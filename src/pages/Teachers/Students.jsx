// Students.js 

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';
import {
StudentsContainer,
Content,
StudentsContent,
StudentsHeader,
StudentList,
StudentItem,
AddStudentForm,
AddStudentInput,
AddStudentButton,
} from '../../styles/StudentsStyles'; 

const Students = () => {

const [newStudent, setNewStudent] = useState({
name: '',
registrationNumber: '',
grade: ''
});
const [students, setStudents] = useState([]);
const baseurl = import.meta.env.VITE_BASEURL;

const fetchStudents = useCallback(async () => {
try {
const response = await axios.get(`${baseurl}/api/v1/students/getall`);


setStudents(response?.data?.students || []);
} catch (error) {
console.error('Error fetching students:', error);
setStudents([]); 
}
}, []); 

useEffect(() => {
fetchStudents();
}, [fetchStudents]); 

const handleAddStudent = async (e) => {
e.preventDefault();

const { name, registrationNumber, grade } = newStudent;

if (!name.trim() || !registrationNumber.trim() || !grade.trim()) {
return alert("Please Fill All Fields");
}

try {
const response = await axios.post(`${baseurl}/api/v1/students/create`, newStudent);

      
      if (response.status === 201 || response.status === 200) {

          
          await fetchStudents(); 
          
         
          window.alert(`Student Detils Added Successfully`);
          
         
          setNewStudent({ name: '', registrationNumber: '', grade: '' });
      } else {
          window.alert("Server error: Student data not returned.");
      }

} catch (error) {
console.error('Error adding student:', error);
      window.alert("Error adding student. Please check the console and server connection.");
}
};

return (
<StudentsContainer>
 <Sidebar/>
<Content>
<StudentsContent>
<StudentsHeader>Students</StudentsHeader>

<AddStudentForm onSubmit={handleAddStudent}>
 <AddStudentInput
type='text'
placeholder='Enter Student Name'
value={newStudent.name}
onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
/>

<AddStudentInput
type='text'
 placeholder='Enter Registration ID'
value={newStudent.registrationNumber}
onChange={(e) => setNewStudent({ ...newStudent, registrationNumber: e.target.value })}
 />

 <AddStudentInput
 type='text'
placeholder='Enter Class'
 value={newStudent.grade}
onChange={(e) => setNewStudent({ ...newStudent, grade: e.target.value })}
 />

<AddStudentButton type='submit'>Add Student</AddStudentButton>
</AddStudentForm>

 <StudentList>
{students.map((student) => (
 <StudentItem key={student?._id || student?.registrationNumber}>
{student?.name} - {student?.registrationNumber} - {student?.grade}
</StudentItem>
))}
</StudentList>

</StudentsContent>
</Content>
</StudentsContainer>
  );
};

export default Students;