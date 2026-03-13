import React from 'react';
import './EventModal.css';

const categoryColors = {
  Community: '#6366f1', Sports: '#ef4444', Arts: '#f59e0b',
  Education: '#8b5cf6', Health: '#14b8a6', Social: '#ec4899', Other: '#64748b'
};

export default function EventModal({ event, onClose, onEdit, onDelete, onAttend }) {
  const d = new Date(event.date);
  const color = categoryColors[event.category] || '#6366f1';

  const handleDelete = () => {
    if (window.confirm('Delete this event?')) onDelete(event._id);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal event-modal" onClick={e => e.stopPropagation()}>
        <div className="em-header" style={{ '--event-color': color }}>
          <div className="em-category">{event.category}</div>
          <button className="em-close" onClick={onClose}>✕</button>
        </div>

        <div className="em-body">
          <h2 className="em-title">{event.title}</h2>

          {event.description && (
            <p className="em-description">{event.description}</p>
          )}

          <div className="em-details">
            <div className="em-detail">
              <span className="em-icon">📅</span>
              <div>
                <p className="em-detail-label">Date</p>
                <p>{d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>

            {event.time && (
              <div className="em-detail">
                <span className="em-icon">⏰</span>
                <div>
                  <p className="em-detail-label">Time</p>
                  <p>{event.time}</p>
                </div>
              </div>
            )}

            {event.location && (
              <div className="em-detail">
                <span className="em-icon">📍</span>
                <div>
                  <p className="em-detail-label">Location</p>
                  <p>{event.location}</p>
                </div>
              </div>
            )}

            {event.organizer && (
              <div className="em-detail">
                <span className="em-icon">👤</span>
                <div>
                  <p className="em-detail-label">Organizer</p>
                  <p>{event.organizer}</p>
                </div>
              </div>
            )}

            <div className="em-detail">
              <span className="em-icon">👥</span>
              <div>
                <p className="em-detail-label">Attendees</p>
                <p>{event.attendees}{event.maxAttendees ? ` / ${event.maxAttendees}` : ''}</p>
              </div>
            </div>
          </div>

          {event.maxAttendees && (
            <div className="em-progress">
              <div className="em-progress-bar"
                style={{ width: `${Math.min((event.attendees / event.maxAttendees) * 100, 100)}%`, background: color }}>
              </div>
            </div>
          )}
        </div>

        <div className="em-footer">
          <div className="em-actions-left">
            <button className="btn btn-ghost" onClick={() => onEdit(event)}>✎ Edit</button>
            <button className="btn btn-danger" onClick={handleDelete}>🗑 Delete</button>
          </div>
          <button className="btn btn-primary" onClick={() => onAttend(event._id)}>
            ✓ Attend
          </button>
        </div>
      </div>
    </div>
  );
}
