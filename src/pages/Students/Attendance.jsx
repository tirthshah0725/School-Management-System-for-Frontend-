// AttendanceSection.js - Fixed Retrieval Logic

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';


import { 
    AttendanceContainer, 
    SidebarContainer, 
    Content, 
    AttendanceContent, 
    AttendanceHeader, 
    AttendanceList, 
    AttendanceItem, 
    AttendanceDate, 
    AttendanceStatus 
} 
    from '../../styles/AttendanceStyles'; 


const baseurl = import.meta.env.VITE_BASEURL;

const FETCH_STUDENT_ATTENDANCE_ROUTE_BY_NAME = `${baseurl}/api/v1/attendance/student/name/`; 


const getLoggedInStudentName = () => {
    
    const userDataJson = localStorage.getItem('user'); 

    if (!userDataJson) {
        
        console.error("Local Storage key 'user' is missing.");
        return null; 
    }

    try {
        
        const userData = JSON.parse(userDataJson);
        
       
        if (userData && userData.name) {
            return userData.name;
        } else {
            console.error("User data found but 'name' field is missing or empty.");
            return null;
        }
    } catch (e) {
        
        console.error("Error: Could not parse stored user data.", e);
        return null;
    }
};


const AttendanceSection = () => {
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [studentName, setStudentName] = useState(null); 
    const [error, setError] = useState(null);

    
    const redirectToLogin = () => {
    
        console.log("Redirecting to login...");
    };

    const fetchAttendance = useCallback(async () => {
        const name = getLoggedInStudentName(); 
        setStudentName(name);

        if (!name) {
            setError("Authentication Error: Student name not found in session data. Please log in again.");
            setLoading(false);
           
            setTimeout(redirectToLogin, 3000); 
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const encodedName = encodeURIComponent(name);
            
           
            const response = await axios.get(FETCH_STUDENT_ATTENDANCE_ROUTE_BY_NAME + encodedName);
            
            setAttendanceRecords(response.data.attendance || []); 
            
        } catch (err) {
            console.error('Error fetching attendance:', err.response?.data || err.message);
            setError(`Failed to load attendance for ${name}. Check network connection or backend error.`);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAttendance();
    }, [fetchAttendance]);

    
    const getStatusTextAndColor = (status) => {
        let color = '#333';
        if (status && status.includes('Present')) {
            color = 'green';
        } else if (status && status.includes('Absent with apology')) {
            color = 'orange';
        } else if (status && status.includes('Absent')) {
            color = 'red';
        }
        return { text: status || 'Unknown', color: color };
    };



    if (loading) {
        return (
            <AttendanceContainer>
                <Sidebar />
                <Content><AttendanceContent><AttendanceHeader>Loading Attendance Records...</AttendanceHeader></AttendanceContent></Content>
            </AttendanceContainer>
        );
    }
    
    if (error) {
        return (
            <AttendanceContainer>
                <Sidebar />
                <Content><AttendanceContent><AttendanceHeader style={{ color: 'red' }}>{error}</AttendanceHeader></AttendanceContent></Content>
            </AttendanceContainer>
        );
    }
    
    return (
        <AttendanceContainer>
            <SidebarContainer>
                <Sidebar />
            </SidebarContainer>
            <Content>
                <AttendanceContent>
                    <AttendanceHeader>Attendance Records for: {studentName || 'Student'}</AttendanceHeader>
                    
                    {attendanceRecords.length === 0 ? (
                        <p style={{ textAlign: 'center', marginTop: '50px', color: '#888' }}>
                            No attendance records found for {studentName || 'you'}.
                        </p>
                    ) : (
                        <AttendanceList>
                            {attendanceRecords.map((record, index) => {
                                const { text: statusText, color: statusColor } = getStatusTextAndColor(record.status);
                                
                                return (
                                    <AttendanceItem key={index}>
                                        <AttendanceDate>
                                            **Date:** {new Date(record.date).toLocaleDateString('en-GB', {
                                                year: 'numeric', month: 'short', day: 'numeric'
                                            })}
                                        </AttendanceDate>
                                        <AttendanceStatus style={{ color: statusColor, fontWeight: 'bold' }}>
                                            **Status:** {statusText}
                                        </AttendanceStatus>
                                    </AttendanceItem>
                                );
                            })}
                        </AttendanceList>
                    )}
                </AttendanceContent>
            </Content>
        </AttendanceContainer>
    );
};

export default AttendanceSection;