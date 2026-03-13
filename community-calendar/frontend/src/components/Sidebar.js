import React from 'react';
import './Sidebar.css';

const CATEGORIES = ['All', 'Community', 'Sports', 'Arts', 'Education', 'Health', 'Social', 'Other'];

const categoryColors = {
  Community: '#6366f1', Sports: '#ef4444', Arts: '#f59e0b',
  Education: '#8b5cf6', Health: '#14b8a6', Social: '#ec4899', Other: '#64748b'
};

export default function Sidebar({ events, filterCategory, setFilterCategory, onEventClick, currentDate }) {
  const upcoming = events
    .filter(e => new Date(e.date) >= new Date())
    .slice(0, 5);

  const stats = {
    total: events.length,
    attendees: events.reduce((sum, e) => sum + (e.attendees || 0), 0),
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h4 className="sidebar-title">Filter by Category</h4>
        <div className="category-list">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${filterCategory === cat ? 'active' : ''}`}
              onClick={() => setFilterCategory(cat)}
              style={filterCategory === cat && cat !== 'All' ? { '--cat-color': categoryColors[cat] } : {}}
            >
              {cat !== 'All' && (
                <span className="cat-dot" style={{ background: categoryColors[cat] }}></span>
              )}
              {cat === 'All' && <span className="cat-all-icon">◈</span>}
              {cat}
              <span className="cat-count">
                {cat === 'All' ? events.length : events.filter(e => e.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h4 className="sidebar-title">Month Stats</h4>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-num">{stats.total}</span>
            <span className="stat-label">Events</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">{stats.attendees}</span>
            <span className="stat-label">Attendees</span>
          </div>
        </div>
      </div>

      <div className="sidebar-section">
        <h4 className="sidebar-title">Upcoming</h4>
        {upcoming.length === 0 ? (
          <p className="no-upcoming">No upcoming events</p>
        ) : (
          <div className="upcoming-list">
            {upcoming.map(event => {
              const d = new Date(event.date);
              return (
                <div key={event._id} className="upcoming-event" onClick={() => onEventClick(event)}>
                  <div className="upcoming-date">
                    <span>{d.getDate()}</span>
                  </div>
                  <div className="upcoming-info">
                    <p className="upcoming-title">{event.title}</p>
                    <p className="upcoming-time">{event.time || 'All day'}</p>
                  </div>
                  <div className="upcoming-cat-dot" style={{ background: categoryColors[event.category] }}></div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
