import React, { useState, useCallback } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid'; 


import {
    AttendanceContainer,
    Content,
    AttendanceContent,
    AttendanceHeader,
    AttendanceList,
    AttendanceItem,
    StudentName,
    CheckboxLabel,
    Divider,
    SubmitButton,
} from '../../styles/AttendanceStyles'; 


const baseurl = import.meta.env.VITE_BASEURL;
const SUBMIT_ATTENDANCE_ROUTE = `${baseurl}/api/v1/attendance/create`; 


const Attendance = () => {
    
    const [enteredStudentName, setEnteredStudentName] = useState('');
    const [localStudentList, setLocalStudentList] = useState([]);

    
    const [attendanceData, setAttendanceData] = useState([]);
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]); 
    const [submitting, setSubmitting] = useState(false);
    
   
    const [isSubmitted, setIsSubmitted] = useState(false);


    
    const handleAddStudent = () => {
        const name = enteredStudentName.trim();
        if (name) {
            const newStudent = { 
                _id: uuidv4(), 
                name: name 
            };
            
           
            setLocalStudentList(prevList => [...prevList, newStudent]);
            
            
            setAttendanceData(prevData => [
                ...prevData, 
                { student: newStudent._id, status: 'Present', name: name } 
            ]);

            setEnteredStudentName(''); 
        }
    };

   
    const handleStatusChange = (studentId, status) => {
        setAttendanceData(prevData => 
            prevData.map(record => 
                record.student === studentId ? { ...record, status: status } : record
            )
        );
    };

   
    const handleSubmit = async () => {
        if (localStudentList.length === 0 || !attendanceDate) {
            alert("Please enter student names and select an attendance date.");
            return;
        }

        setSubmitting(true);

        try {
            const payload = {
                date: attendanceDate, 
                attendanceData: attendanceData,
            };

            const response = await axios.post(
                SUBMIT_ATTENDANCE_ROUTE,
                payload
            );

            console.log('Attendance submitted:', response.data);
            alert("Attendance Submitted Successfully!");
            
            
            setIsSubmitted(true);
            
          

        } catch (error) {
            console.error('Error submitting attendance:', error.response?.data || error.message);
            alert(`Failed to submit attendance: ${error.response?.data?.message || 'Server error.'}`);
        } finally {
            setSubmitting(false);
        }
    };
    
  
    const AttendanceSummary = ({ data, date }) => (
        <>
            <h3 style={{ borderBottom: '2px solid green', paddingBottom: '5px' }}>
                ✅ Attendance Submitted for {new Date(date).toLocaleDateString()}
            </h3>
            <p style={{ fontWeight: 'bold' }}>Total Students: {data.length}</p>
            <AttendanceList>
                {data.map((record, index) => (
                    <React.Fragment key={record.student}>
                        <AttendanceItem>
                            <StudentName style={{ fontWeight: 'bold' }}>{record.name}</StudentName>
                            <span style={{ 
                                padding: '5px 10px', 
                                borderRadius: '4px', 
                                background: record.status.startsWith('Present') ? '#e6ffe6' : '#ffe6e6', 
                                color: record.status.startsWith('Present') ? 'green' : 'red',
                                marginLeft: 'auto'
                            }}>
                                {record.status}
                            </span>
                        </AttendanceItem>
                        {index !== data.length - 1 && <Divider />}
                    </React.Fragment>
                ))}
            </AttendanceList>
            <SubmitButton 
                onClick={() => {
                    setIsSubmitted(false); 
                    setLocalStudentList([]); 
                    setAttendanceData([]);
                    setAttendanceDate(new Date().toISOString().split('T')[0]); 
                }}
                style={{ marginTop: '20px', background: '#f0ad4e' }}
            >
                Enter New Attendance
            </SubmitButton>
        </>
    );
    
    return (
        <AttendanceContainer>
            <Sidebar />
            <Content>
                <AttendanceContent>
                    <AttendanceHeader>Student Attendance - Manual Entry</AttendanceHeader>
                    
                    {isSubmitted ? (
                        
                        <AttendanceSummary 
                            data={attendanceData} 
                            date={attendanceDate} 
                        />
                    ) : (
                       
                        <>
                           
                            <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                                <label htmlFor="attendance-date" style={{ fontWeight: 'bold', marginRight: '10px' }}>
                                    Select Date:
                                </label>
                                <input
                                    type="date"
                                    id="attendance-date"
                                    value={attendanceDate}
                                    onChange={(e) => setAttendanceDate(e.target.value)}
                                    required
                                />
                            </div>
                            
                           
                            <div style={{ marginBottom: '30px', padding: '15px', border: '1px dashed #ccc', borderRadius: '4px' }}>
                                <h3 style={{ marginTop: 0 }}>Add Student</h3>
                                <input
                                    type="text"
                                    placeholder="Enter student name"
                                    value={enteredStudentName}
                                    onChange={(e) => setEnteredStudentName(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddStudent()}
                                    style={{ padding: '8px', marginRight: '10px', width: '70%' }}
                                />
                                <button 
                                    onClick={handleAddStudent} 
                                    disabled={!enteredStudentName.trim()}
                                    style={{ padding: '8px 15px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
                                >
                                    Add
                                </button>
                            </div>

                            
                            {localStudentList.length > 0 ? (
                                <>
                                    <h3 style={{ borderBottom: '2px solid #007bff', paddingBottom: '5px' }}>Attendance Marking</h3>
                                    <AttendanceList>
                                        {localStudentList.map((student, index) => {
                                            const record = attendanceData.find(r => r.student === student._id);
                                            
                                            return (
                                                <React.Fragment key={student._id}>
                                                    <AttendanceItem>
                                                        <StudentName>{student.name}</StudentName>
                                                        
                                                        <CheckboxLabel>
                                                            <input type="radio" name={`status_${student._id}`} checked={record?.status === 'Present'} onChange={() => handleStatusChange(student._id, 'Present')} />
                                                            Present
                                                        </CheckboxLabel>
                                                        <CheckboxLabel>
                                                            <input type="radio" name={`status_${student._id}`} checked={record?.status === 'Absent'} onChange={() => handleStatusChange(student._id, 'Absent')} />
                                                            Absent
                                                        </CheckboxLabel>
                                                        <CheckboxLabel>
                                                            <input type="radio" name={`status_${student._id}`} checked={record?.status === 'Absent with apology'} onChange={() => handleStatusChange(student._id, 'Absent with apology')} />
                                                            Absent w/ apology
                                                        </CheckboxLabel>
                                                    </AttendanceItem>
                                                    {index !== localStudentList.length - 1 && <Divider />}
                                                </React.Fragment>
                                            );
                                        })}
                                    </AttendanceList>
                                    
                                    <SubmitButton onClick={handleSubmit} disabled={submitting || !attendanceDate}>
                                        {submitting ? 'Submitting...' : 'Submit Attendance'}
                                    </SubmitButton>
                                </>
                            ) : (
                                <p style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>
                                    Start by adding student names above to begin marking attendance.
                                </p>
                            )}
                        </>
                    )}

                </AttendanceContent>
            </Content>
        </AttendanceContainer>
    );
};

export default Attendance;