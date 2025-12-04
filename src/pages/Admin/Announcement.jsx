import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';

import {
  AnnouncementContainer,
  Content,
  Title,
  AnnouncementForm,
  FormGroup,
  Label,
  TextArea,
  Button,
  AnnouncementList,
  AnnouncementItem,
  AnnouncementContent,
} from '../../styles/AnnouncementStyles';

const Announcement = () => {

  const [announcement, setAnnouncement] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const baseurl = import.meta.env.VITE_BASEURL;
  // Fetch all announcements
  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get(
        `${baseurl}/api/v1/announcements/getall`
      );
      setAnnouncements(response.data.announcements || []);
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${baseurl}/api/v1/announcements`, {
        announcement: announcement,
      });

     
      alert("Announcement Added Successfully");

      setAnnouncement('');
      fetchAnnouncements();
    } catch (error) {
      console.error('Error sending announcement:', error);
      alert("Error sending announcement");
    }
  };

  return (
    <AnnouncementContainer>
      <Sidebar />

      <Content>
        <Title>Announcement</Title>

        
        <AnnouncementForm onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor='announcement'>Announcement:</Label>

            <TextArea
              id='announcement'
              required
              rows={4}
              cols={50}
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
            />
          </FormGroup>

          <Button type='submit'>Send Announcement</Button>
        </AnnouncementForm>

       
        <h2>Announcements</h2>

        <AnnouncementList>
          {announcements.map((item) => (
            <AnnouncementItem key={item._id}>
              <AnnouncementContent>{item.announcement}</AnnouncementContent>
            </AnnouncementItem>
          ))}
        </AnnouncementList>

      </Content>
    </AnnouncementContainer>
  );
};

export default Announcement;
