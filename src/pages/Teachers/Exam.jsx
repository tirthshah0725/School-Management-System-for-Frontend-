// Exam.js (Guaranteed Data Refetch after successful post)
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';
import {
ExamContainer,
SidebarContainer,
Content,
ExamHeader,
ExamForm,
FormLabel,
FormInput,
AddButton,
} from '../../styles/ExamStyles';

const Exam = () => {
const [examData, setExamData] = useState([]);
const [name, setName] = useState('');
const [registrationNumber, setRegistrationNumber] = useState('');
const [className, setClassName] = useState('');
const [marks, setMarks] = useState('');
const baseurl = import.meta.env.VITE_BASEURL;


const fetchExams = useCallback(async () => {
try {
// Setting data to an empty array before the fetch can help clear stale data
      setExamData([]); 
 const response = await axios.get(`${baseurl}/api/v1/exam/getall`);
setExamData(response?.data?.exams || []);
} catch (error) {
console.error('Error fetching exams:', error);
setExamData([]);
}
}, []);


useEffect(() => {
fetchExams();
}, [fetchExams]); 

const handleAddExam = async (e) => {
e.preventDefault();
 
    if (!name || !registrationNumber || !className || !marks) {
        window.alert("Please fill out all fields.");
        return;
    }

const newExam = { 
 name,
registrationNumber,
 className,
marks: Number(marks)
 };

try {
const response = await axios.post(
`${baseurl}/api/v1/exam/create`,
 newExam
);

if (response.status === 201 || response.status === 200) {
        
        await fetchExams(); 
        
        
        setName('');
setRegistrationNumber('');
 setClassName('');
 setMarks('');
        window.alert(`Exam Deatils Added Successfully`);
} else {
          window.alert("Server error: Exam data not returned.");
      }

} catch (error) {
console.error('Error adding exam:', error);
      window.alert("Error adding exam. Check the server connection and console for details.");
}
};

const calculateTotalMarks = () => {
 return examData.reduce((acc, exam) => acc + (exam?.marks || 0), 0);
 };

return (
 <ExamContainer>
<SidebarContainer>
<Sidebar />
</SidebarContainer>
<Content>
<ExamHeader>Exam Details</ExamHeader>

<ExamForm onSubmit={handleAddExam}>
<FormLabel>Exam Name :</FormLabel>
<FormInput type="text" required value={name} onChange={(e) => setName(e.target.value)} />

<FormLabel>Registration ID :</FormLabel>
<FormInput type="text" required value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} />

<FormLabel>Class :</FormLabel>
<FormInput type="text" required value={className} onChange={(e) => setClassName(e.target.value)} />

<FormLabel>Marks :</FormLabel>
<FormInput type="number" required value={marks} onChange={(e) => setMarks(e.target.value)} />

<AddButton type="submit">Add Exam</AddButton>
</ExamForm>

<h2>Total Marks: {calculateTotalMarks()}</h2>

<h3>Exam Details:</h3>
<ul>
{examData.map((exam, index) => (

<li key={exam._id || index}>
Exam Name: **{exam?.name || "N/A"}**, **Registration ID: {exam?.registrationNumber || "N/A"}**, **Class: {exam?.className || "N/A"}**, Marks: **{exam?.marks ?? "N/A"}**
       </li>
     ))}
      </ul>
    </Content>
  </ExamContainer>
 );
};

export default Exam;