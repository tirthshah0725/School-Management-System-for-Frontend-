// StudentAssignments.js
import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import Sidebar from './Sidebar';

import {
  AssignmentsContainer,
  SidebarContainer,
  Content,
  AssignmentCard,
  AssignmentTitle,
  AssignmentDescription,
  AssignmentButton,
  AssignmentDoneMessage,
  AssignmentsContent
} from '../../styles/AssignmentsStyles'; 


const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const baseurl = import.meta.env.VITE_BASEURL;
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      
      const response = await axios.get(`${baseurl}/api/v1/assignments/getall`);
      
      
      const assignmentsWithStatus = (response.data.assignments || []).map(assign => ({
        ...assign,
    
        done: assign.submissionStatus === 'Submitted' || false, 
      }));

      setAssignments(assignmentsWithStatus);
    } catch (error) {
      console.error('Error fetching assignments:', error);
      alert('Failed to fetch assignments.');
      
      setAssignments([
        { id: 'mock_1', title: 'Math Homework: Algebra', description: 'Solve problems 1-10 from Chapter 5. Due Dec 10.', done: false },
        { id: 'mock_2', title: 'Science Project: Photosynthesis', description: 'Write a 500-word report.', done: true },
      ]);
    }
  };

 
  const handleDoAssignment = async (assignmentId, submissionText) => {
    if (!submissionText.trim()) {
        alert("Submission content cannot be empty.");
        return;
    }
    
    
    const submissionEndpoint = `${baseurl}/api/v1/assignments/submit/${assignmentId}`;
    
    try {
        const payload = {
            studentId: 'CURRENT_STUDENT_ID', 
            submissionText: submissionText,
            submittedAt: new Date().toISOString(),
        };

        const response = await axios.post(submissionEndpoint, payload);
        
        if (response.status === 200 || response.status === 201) {
            
            
            setAssignments(prevAssignments => 
                prevAssignments.map(assign => 
                    assign.id === assignmentId ? { ...assign, done: true } : assign
                )
            );

            alert('✅ Assignment submitted successfully!');
        }

    } catch (error) {
        console.error(`Error submitting assignment ${assignmentId}:`, error.response?.data || error.message);
        
        const errorMessage = error.response?.data?.message || 'Failed to submit assignment due to a server error.';
        alert(`❌ Submission Failed: ${errorMessage}`);
    }
  };

  return (
    <AssignmentsContainer>
      <SidebarContainer>
        <Sidebar />
      </SidebarContainer>
      <Content>
        <AssignmentsContent >
        <h1>Assignments</h1>
        {assignments.length === 0 && <p>Loading assignments...</p>}

        {assignments.map((assignment) => (
          <AssignmentCard key={assignment.id}>
            <AssignmentTitle>{assignment.title}</AssignmentTitle>
            <AssignmentDescription>{assignment.description}</AssignmentDescription>
            
            {!assignment.done ? (
              
              <AssignmentForm 
                assignmentId={assignment.id}
                onDoAssignment={handleDoAssignment} 
              />
            ) : (
              <AssignmentDoneMessage>Assignment Done ✅</AssignmentDoneMessage>
            )}
          </AssignmentCard>
        ))}
        </AssignmentsContent>
      </Content>
    </AssignmentsContainer>
  );
};


const AssignmentForm = ({ assignmentId, onDoAssignment }) => {
  const [opinion, setOpinion] = useState('');

  const handleInputChange = (event) => {
    setOpinion(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (opinion.trim() !== '') {
    
      onDoAssignment(assignmentId, opinion); 
      setOpinion(''); 
    } else {
      alert("Please provide your assignment.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea 
        value={opinion} 
        onChange={handleInputChange} 
        placeholder="Enter your assignment submission here..." 
        rows="5"
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      />
      <AssignmentButton type="submit">Submit Assignment</AssignmentButton>
    </form>
  );
};

export default StudentAssignments;