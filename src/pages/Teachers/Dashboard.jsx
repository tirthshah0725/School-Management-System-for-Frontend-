// TeacherDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';


import { 
  TeacherDashboardContainer, 
  Content, 
  Section, 
  SectionTitle, 
  CardContainer, 
  Card, 
  CardTitle, 
  CardContent,
  ActivityList,       
  ActivityItem,       
  EventItem,          
  ErrorText           
} 
from '../../styles/DashboardStyles';

const mockRecentActivity = [
  { id: 1, description: "Graded Math Quiz for Class 7B", timestamp: "5 mins ago" },
  { id: 2, description: "Posted new assignment: History Essay", timestamp: "3 hours ago" },
  { id: 3, description: "Approved leave request for student ID 1205", timestamp: "Yesterday" },
];

const TeacherDashboard = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);
 const baseurl = import.meta.env.VITE_BASEURL;
  
  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${baseurl}/api/v1/events/getall`);
      
   
      const eventData = response.data.events || [];
      
      const formattedEvents = eventData.map(e => ({
        title: e.event || "Untitled Event", 
        date: e.date ? new Date(e.date).toLocaleDateString() : 'Date TBD', 
        id: e._id || Math.random()
      }));
      
      setEvents(formattedEvents);
      setError(null);
      
    } catch (error) {
      console.error('Error fetching events:', error);
  
      setEvents([
          { id: 101, title: 'Exam Week Starts', date: 'Dec 15, 2025' },
          { id: 102, title: 'Grade Submission Deadline', date: 'Dec 20, 2025' },
          { id: 103, title: 'Winter Holiday Starts', date: 'Dec 24, 2025' }
      ]);
      setError('Could not connect to event API. Showing simulated data.');
    }
  };

  
  useEffect(() => {
    fetchEvents();
  }, []);

  
  const teacherStats = [
    { title: 'Classes Taught', value: '4' },
    { title: 'Total Students', value: '500' },
    { title: 'Pending Grades', value: '25' },
  ];

  return (
    <TeacherDashboardContainer>
      <Sidebar />
      <Content>
        <h1>Teacher Dashboard Overview 🧑‍🏫</h1>
        <p>Current Time: **{new Date().toLocaleString()}**</p>
        {error && <ErrorText>{error}</ErrorText>}

        
        <Section>
          <SectionTitle>Overview</SectionTitle>
          <CardContainer>
            {teacherStats.map((stat, index) => (
              <Card key={index}>
                <CardTitle>{stat.title}</CardTitle>
                <CardContent>{stat.value}</CardContent>
              </Card>
            ))}
          </CardContainer>
        </Section>

       
        <Section>
          <SectionTitle>Recent Activity 🔄</SectionTitle>
          <ActivityList>
            {mockRecentActivity.map((activity) => (
              <ActivityItem key={activity.id}>
                <span>{activity.description}</span>
                <span style={{ fontStyle: 'italic', color: '#999', fontSize: '13px' }}>{activity.timestamp}</span>
              </ActivityItem>
            ))}
          </ActivityList>
        </Section>

        <Section>
          <SectionTitle>Upcoming Events 🗓️</SectionTitle>
          {events.length > 0 ? (
            <ActivityList> 
              {events
                .slice(0, 3) 
                .map((event) => (
                  <EventItem key={event.id}>
                    <span>{event.title}</span>
                    <span>{event.date}</span>
                  </EventItem>
              ))}
            </ActivityList>
          ) : (
            <p>No upcoming events scheduled.</p>
          )}
        </Section>
        
        

      </Content>
    </TeacherDashboardContainer>
  );
};

export default TeacherDashboard;