import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';
import {
  TeachersContainer,
  Content,
  TeachersContent,
  TeachersHeader,
  TeacherList,
  TeacherItem,
  AddTeacherForm,
  AddTeacherInput,
  AddTeacherButton,
} from '../../styles/TeachersStyles';

const Teachers = () => {

  const [newTeacher, setNewTeacher] = useState({
    name: '',
    email: '',
    subject: '',
    class: ''
  });

  const [teachers, setTeachers] = useState([]);
  const baseurl = import.meta.env.VITE_BASEURL;
  const fetchTeachers = useCallback(async () => {
    try {
      const response = await axios.get(`${baseurl}/api/v1/teachers/getall`);
      setTeachers(response?.data?.teachers || []);
    } catch (error) {
      console.error('Error fetching teachers:', error);
      setTeachers([]);
    }
  }, []);

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  const handleAddTeacher = async (e) => {
    e.preventDefault();

    const { name, email, subject, class: className } = newTeacher;

    if (!name.trim() || !email.trim() || !subject.trim() || !className.trim()) {
      return alert("Please Fill All Fields");
    }

    try {
      const response = await axios.post(
        `${baseurl}/api/v1/teachers/create`,
        newTeacher
      );

      if (response.status === 200 || response.status === 201) {
        await fetchTeachers();
        alert("Teacher Detail Added Successfully!");
        setNewTeacher({ name: '', email: '', subject: '', class: '' });
      }

    } catch (error) {
      console.error('Error adding teacher:', error);
      alert("Error adding teacher. Please check the console and server connection.");
    }
  };

  return (
    <TeachersContainer>
      <Sidebar />
      <Content>
        <TeachersContent>
          <TeachersHeader>Teachers</TeachersHeader>

          <AddTeacherForm onSubmit={handleAddTeacher}>

            <AddTeacherInput
              type="text"
              placeholder="Enter Teacher Name"
              value={newTeacher.name}
              onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
            />

            <AddTeacherInput
              type="email"
              placeholder="Enter Teacher Email"
              value={newTeacher.email}
              onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
            />

            <AddTeacherInput
              type="text"
              placeholder="Enter Subject"
              value={newTeacher.subject}
              onChange={(e) => setNewTeacher({ ...newTeacher, subject: e.target.value })}
            />

            
            <AddTeacherInput
              type="text"
              placeholder="Enter Class"
              value={newTeacher.class}
              onChange={(e) => setNewTeacher({ ...newTeacher, class: e.target.value })}
            />

            <AddTeacherButton type="submit">Add Teacher</AddTeacherButton>
          </AddTeacherForm>

          <TeacherList>
            {teachers?.map((teacher) => (
              <TeacherItem key={teacher?._id || teacher?.email}>
                {teacher?.name} - {teacher?.email} - {teacher?.subject} - Class: {teacher?.class}
              </TeacherItem>
            ))}
          </TeacherList>

        </TeachersContent>
      </Content>
    </TeachersContainer>
  );
};

export default Teachers;
