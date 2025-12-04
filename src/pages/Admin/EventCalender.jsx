import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';
import {
  EventCalendarContainer,
  Content,
  CalendarContainer,
  Events,
  Event,
  AddEventForm,
  EventInput,
  AddEventButton,
  ErrorText,
} from '../../styles/EventCalendarStyles';

const EventCalender = () => {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState('');
  const [error, setError] = useState(null);
  const baseurl = import.meta.env.VITE_BASEURL;
  // Fetch all events
  const fetchEvents = async () => {
    try {
      const res = await axios.get(`${baseurl}/api/v1/events/getall`);
      const list = Array.isArray(res.data.event) ? res.data.event : [];
      setEvents(list);
    } catch (err) {
      console.error("Error fetching events:", err);
      setError("Failed to load events");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Add event
  const addEvent = async (e) => {
    e.preventDefault();
    setError(null);

    if (!newEvent.trim()) {
      setError("Please enter event name");
      return;
    }

    try {
      await axios.post(`${baseurl}/api/v1/events/create`, {
        events: newEvent, // backend expects "events"
      });

      setNewEvent(""); // Clear input
      fetchEvents(); // Refresh list
      alert("Event Added Successfully");
    } catch (err) {
      console.error(err);
      setError("Error adding event");
    }
  };

  return (
    <EventCalendarContainer>
      <Sidebar />
      <Content>
        <h1>Event & Calendar</h1>

        <CalendarContainer>Calendar</CalendarContainer>

        <AddEventForm onSubmit={addEvent}>
          <h2>Add New Event</h2>

          <EventInput
            type="text"
            placeholder="Enter Event"
            value={newEvent}
            onChange={(e) => setNewEvent(e.target.value)}
          />

          <AddEventButton type="submit">Add Event</AddEventButton>
        </AddEventForm>

        {error && <ErrorText>{error}</ErrorText>}

        <Events>
          <h2>Events</h2>

          {events.length === 0 && <p>No events yet.</p>}

          {events.map((ev) => (
            <Event key={ev._id}>
              {ev.events}
            </Event>
          ))}
        </Events>
      </Content>
    </EventCalendarContainer>
  );
};

export default EventCalender;
