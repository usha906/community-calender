import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Calendar from './components/Calendar';
import EventModal from './components/EventModal';
import EventForm from './components/EventForm';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [view, setView] = useState('month'); // month | list

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        month: currentDate.getMonth() + 1,
        year: currentDate.getFullYear(),
      };
      if (filterCategory !== 'All') params.category = filterCategory;

      const res = await axios.get(`${API_URL}/events`, { params });
      setEvents(res.data);
    } catch (err) {
      console.error('Failed to fetch events:', err);
      // Use demo data if backend not available
      setEvents(getDemoEvents());
    } finally {
      setLoading(false);
    }
  }, [currentDate, filterCategory]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleCreateEvent = async (eventData) => {
    try {
      await axios.post(`${API_URL}/events`, eventData);
      fetchEvents();
      setShowEventForm(false);
    } catch (err) {
      console.error('Failed to create event:', err);
    }
  };

  const handleUpdateEvent = async (id, eventData) => {
    try {
      await axios.put(`${API_URL}/events/${id}`, eventData);
      fetchEvents();
      setShowEventForm(false);
      setEditingEvent(null);
    } catch (err) {
      console.error('Failed to update event:', err);
    }
  };

  const handleDeleteEvent = async (id) => {
    try {
      await axios.delete(`${API_URL}/events/${id}`);
      fetchEvents();
      setShowEventModal(false);
      setSelectedEvent(null);
    } catch (err) {
      console.error('Failed to delete event:', err);
    }
  };

  const handleAttend = async (id) => {
    try {
      const res = await axios.patch(`${API_URL}/events/${id}/attend`);
      setSelectedEvent(res.data);
      fetchEvents();
    } catch (err) {
      console.error('Failed to update attendance:', err);
    }
  };

  const openNewEventForm = (date = null) => {
    setEditingEvent(null);
    setSelectedDate(date);
    setShowEventForm(true);
  };

  const openEditForm = (event) => {
    setEditingEvent(event);
    setShowEventForm(true);
    setShowEventModal(false);
  };

  const openEventDetail = (event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  return (
    <div className="app">
      <Header
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
        view={view}
        setView={setView}
        onNewEvent={() => openNewEventForm()}
      />
      <div className="app-body">
        <Sidebar
          events={events}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          onEventClick={openEventDetail}
          currentDate={currentDate}
        />
        <main className="main-content">
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading events...</p>
            </div>
          ) : (
            <Calendar
              currentDate={currentDate}
              events={events}
              view={view}
              onDayClick={(date) => openNewEventForm(date)}
              onEventClick={openEventDetail}
            />
          )}
        </main>
      </div>

      {showEventModal && selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => { setShowEventModal(false); setSelectedEvent(null); }}
          onEdit={openEditForm}
          onDelete={handleDeleteEvent}
          onAttend={handleAttend}
        />
      )}

      {showEventForm && (
        <EventForm
          event={editingEvent}
          defaultDate={selectedDate}
          onSubmit={editingEvent
            ? (data) => handleUpdateEvent(editingEvent._id, data)
            : handleCreateEvent}
          onClose={() => { setShowEventForm(false); setEditingEvent(null); }}
        />
      )}
    </div>
  );
}

function getDemoEvents() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  return [
    { _id: '1', title: 'Town Hall Meeting', date: new Date(y, m, 5, 18, 0), time: '6:00 PM', location: 'City Hall', category: 'Community', color: '#6366f1', attendees: 42, organizer: 'City Council', description: 'Monthly community town hall. All residents welcome.' },
    { _id: '2', title: 'Park Cleanup Day', date: new Date(y, m, 12, 9, 0), time: '9:00 AM', location: 'Central Park', category: 'Community', color: '#10b981', attendees: 18, organizer: 'Green Team', description: 'Help keep our park beautiful! Gloves and bags provided.' },
    { _id: '3', title: 'Art Workshop', date: new Date(y, m, 15, 14, 0), time: '2:00 PM', location: 'Community Center', category: 'Arts', color: '#f59e0b', attendees: 12, organizer: 'Arts Collective', description: 'Watercolor painting for beginners. Materials included.' },
    { _id: '4', title: 'Farmers Market', date: new Date(y, m, 20, 8, 0), time: '8:00 AM', location: 'Main Street', category: 'Social', color: '#ec4899', attendees: 200, organizer: 'Market Association', description: 'Weekly farmers market with local produce and crafts.' },
    { _id: '5', title: 'Yoga in the Park', date: new Date(y, m, 22, 7, 0), time: '7:00 AM', location: 'Riverside Park', category: 'Health', color: '#14b8a6', attendees: 25, organizer: 'Wellness Club', description: 'Free outdoor yoga session for all skill levels.' },
    { _id: '6', title: 'Book Club', date: new Date(y, m, 25, 19, 0), time: '7:00 PM', location: 'Public Library', category: 'Education', color: '#8b5cf6', attendees: 8, organizer: 'Library Staff', description: 'This month: "The Midnight Library" by Matt Haig.' },
  ];
}

export default App;
