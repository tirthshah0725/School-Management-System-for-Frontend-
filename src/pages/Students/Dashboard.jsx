// StudentDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';


import { 
    StudentDashboardContainer,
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
            
} 
from '../../styles/DashboardStyles'; 


const mockRecentActivity = [
    { id: 1, description: "Received grade (92%) for Math Quiz.", timestamp: "5 mins ago" },
    { id: 2, description: "New assignment posted: History Essay.", timestamp: "3 hours ago" },
    { id: 3, description: "Marked attendance as Present today.", timestamp: "Today, 8:00 AM" },
];

const StudentDashboard = () => {
    const [events, setEvents] = useState([]);
    const [error, setError] = useState(null);
    const baseurl = import.meta.env.VITE_BASEURL;
    
    const studentStats = [
        { title: 'Current GPA', value: '3.8' },
        { title: 'Assignments Due', value: '4' },
        { title: 'Upcoming Exams', value: '2' },
    ];

    
    const fetchEvents = async () => {
        try {
            const response = await axios.get(`${baseurl}/api/v1/events/getall`);
            
            const eventData = response.data.events || [];
            
            // Format events for display
            const formattedEvents = eventData.map(e => ({
                title: e.event || "Untitled Event", 
                date: e.date ? new Date(e.date).toLocaleDateString() : 'Date TBD', 
                id: e._id || Math.random()
            }));
            
            setEvents(formattedEvents);
            setError(null);
            
        } catch (apiError) {
            console.error('Error fetching events:', apiError);
        
            // Fallback Mock Data
            setEvents([
                { id: 101, title: 'Science Project Due', date: 'Dec 10, 2025' },
                { id: 102, title: 'Mid-Term Exam Week', date: 'Dec 15-20, 2025' },
                { id: 103, title: 'Winter Holiday Starts', date: 'Dec 24, 2025' }
            ]);
            setError('Could not connect to event API. Showing simulated data.');
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    return (
        <StudentDashboardContainer>
            <Sidebar />
            <Content>
                <h1>Student Dashboard Overview 📚</h1>
                <p>Current Time: **{new Date().toLocaleString()}**</p>
                
                {error && <ErrorText>{error}</ErrorText>}

                
                <Section>
                    <SectionTitle>My Overview</SectionTitle>
                    <CardContainer>
                        {studentStats.map((stat, index) => (
                            <Card key={index}>
                                <CardTitle>{stat.title}</CardTitle>
                                <CardContent>{stat.value}</CardContent>
                            </Card>
                        ))}
                    </CardContainer>
                </Section>

                <hr/>

                
                <Section>
                    <SectionTitle>Recent Activity 📢</SectionTitle>
                    <ActivityList>
                        {mockRecentActivity.map((activity) => (
                            <ActivityItem key={activity.id}>
                                <span>**{activity.description}**</span>
                                <span style={{ fontStyle: 'italic', color: '#999', fontSize: '13px' }}>{activity.timestamp}</span>
                            </ActivityItem>
                        ))}
                    </ActivityList>
                </Section>

                <hr/>

                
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
        </StudentDashboardContainer>
    );
};

export default StudentDashboard;