// DashboardStyles.js

import styled from 'styled-components';

export const AdminDashboardContainer = styled.div`
  display: flex;
  
  `;

export const Content = styled.div`
  flex: 1;
  padding: 20px;
  // margin-left: ${({ isOpen }) => (isOpen ? '250px' : '80px')}; /* Adjust margin based on sidebar state */
  transition: margin-left 0.3s ease;
  margin-left: 230px;
`;

export const TopContent = styled.div`
  display: flex;
  gap: 20px;
  flex: 1; /* Take remaining space */
  margin-left : 230px;
`;

export const BottomContent = styled.div`
  margin-top: 20px;
  display: flex; /* Make the content side by side */
  gap: 20px; /* Add gap between the components */
`;

export const Section = styled.section`
  margin-bottom: 40px;
  flex: 1; /* Make the sections expand to fill the available space */
`;

export const SectionTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 20px;
  color: #333333; /* Darker text color */
  margin-left:200px;
`;

export const CardContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center; 
`;

export const Card = styled.div`
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
  cursor: pointer;
 
  max-width: 250px;
  &:hover {
    transform: translateY(-5px);
  }
    align-items: center;
    text-align: center;
`;

export const CardTitle = styled.h3`
  font-size: 18px;
  margin-bottom: 10px;
  color: #007bff; 
`;

export const CardContent = styled.p`
  font-size: 16px;
  color: #555555;
`;

export const StudentDashboardContainer = styled.div`
  display: flex;
  padding-left: 240px;
`;


export const TeacherDashboardContainer = styled.div`
  display: flex;
  padding-left: 240px;
`;

export const ActivityList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

// ActivityItem: Styled wrapper for a list item (<li>) for recent activities
export const ActivityItem = styled.li`
  padding: 12px 0;
  border-bottom: 1px dotted #eee;
  color: #555;
  font-size: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:last-child {
    border-bottom: none;
  }
`;

// EventItem: Styled wrapper for a list item (<li>) for upcoming events
export const EventItem = styled.li`
  padding: 12px 0;
  border-bottom: 1px solid #e0e0e0;
  font-weight: 600;
  color: #007bff;
  display: flex;
  justify-content: space-between;
  align-items: center;

  span:last-child {
    color: #495057;
    font-weight: 400;
    background-color: #e9ecef;
    padding: 3px 8px;
    border-radius: 4px;
  }
`;

// ErrorText: Styled wrapper for a paragraph (<p>) to show errors
export const ErrorText = styled.p`
  color: #dc3545; /* Red color for errors */
  background-color: #f8d7da; /* Light red background */
  border: 1px solid #f5c6cb;
  padding: 10px;
  margin-top: 15px;
  border-radius: 5px;
  font-weight: 500;
`;
