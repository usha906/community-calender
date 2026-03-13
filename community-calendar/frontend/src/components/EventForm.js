import React, { useState, useEffect } from 'react';
import './EventForm.css';

const CATEGORIES = ['Community', 'Sports', 'Arts', 'Education', 'Health', 'Social', 'Other'];
const COLORS = ['#6366f1', '#ef4444', '#f59e0b', '#8b5cf6', '#14b8a6', '#ec4899', '#64748b', '#10b981'];

const toLocalDateString = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

export default function EventForm({ event, defaultDate, onSubmit, onClose }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: toLocalDateString(defaultDate) || toLocalDateString(new Date()),
    time: '',
    location: '',
    category: 'Community',
    organizer: '',
    color: '#6366f1',
    maxAttendees: '',
    isPublic: true,
  });

  useEffect(() => {
    if (event) {
      setForm({
        title: event.title || '',
        description: event.description || '',
        date: toLocalDateString(event.date) || '',
        time: event.time || '',
        location: event.location || '',
        category: event.category || 'Community',
        organizer: event.organizer || '',
        color: event.color || '#6366f1',
        maxAttendees: event.maxAttendees || '',
        isPublic: event.isPublic !== false,
      });
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) return;
    const data = { ...form };
    if (data.maxAttendees) data.maxAttendees = parseInt(data.maxAttendees);
    else delete data.maxAttendees;
    onSubmit(data);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal event-form-modal" onClick={e => e.stopPropagation()}>
        <div className="ef-header">
          <h2>{event ? 'Edit Event' : 'New Event'}</h2>
          <button className="em-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="ef-form">
          <div className="form-group">
            <label>Event Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="What's happening?"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Tell people about this event..."
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date *</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Time</label>
              <input type="time" name="time" value={form.time} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Where is it?"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Organizer</label>
              <input
                name="organizer"
                value={form.organizer}
                onChange={handleChange}
                placeholder="Your name / group"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Max Attendees (optional)</label>
            <input
              type="number"
              name="maxAttendees"
              value={form.maxAttendees}
              onChange={handleChange}
              placeholder="Leave blank for unlimited"
              min="1"
            />
          </div>

          <div className="form-group">
            <label>Color</label>
            <div className="color-picker">
              {COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch ${form.color === c ? 'selected' : ''}`}
                  style={{ background: c }}
                  onClick={() => setForm(f => ({ ...f, color: c }))}
                />
              ))}
            </div>
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="isPublic"
                checked={form.isPublic}
                onChange={handleChange}
                style={{ width: 'auto' }}
              />
              Public event (visible to all)
            </label>
          </div>

          <div className="ef-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {event ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
