// Classes.js
import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';
import {
  ClassesContainer,
  Content,
  ClassesContent,
  ClassesHeader,
  ClassList,
  ClassItem,
  AddClassForm,
  AddClassInput,
  AddClassButton,
} from '../../styles/ClassesStyles';

const Classes = () => {

  const [newClassName, setNewClassName] = useState('');
  const [classes, setClasses] = useState([]);
  const baseurl = import.meta.env.VITE_BASEURL;
  // Fetch classes
  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${baseurl}/api/v1/class/getall`);

      if (response.data && Array.isArray(response.data.classes)) {
        setClasses(response.data.classes);
      }
    } catch (error) {
      console.error('Error fetching classes:', error.message);
    }
  };

  
  const handleAddClass = async (e) => {
    e.preventDefault();

    if (newClassName.trim() === '') return;

    try {
      const response = await axios.post(`${baseurl}/api/v1/class`, {
        grade: newClassName
      });

      const createdClass = response.data.class; 

      if (!createdClass) {
        console.error("Backend did not return class object!");
        return;
      }

      
      setClasses(prev => [...prev, createdClass]); 

      setNewClassName('');

    } catch (error) {
      console.error('Error adding class:', error);
    }
  };

  return (
    <ClassesContainer>
      <Sidebar />
      <Content>
        <ClassesContent>
          <ClassesHeader>Classes</ClassesHeader>

          <AddClassForm onSubmit={handleAddClass}>
            <AddClassInput
              type="text"
              placeholder="Enter a Class Name"
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
            />
            <AddClassButton type="submit">Add Class</AddClassButton>
          </AddClassForm>

          <ClassList>
            {classes.map((classItem, index) => (
              <ClassItem key={classItem._id || index}>
                {classItem.grade}
              </ClassItem>
            ))}
          </ClassList>

        </ClassesContent>
      </Content>
    </ClassesContainer>
  );
};

export default Classes;
