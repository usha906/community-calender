import React from 'react';
import './Calendar.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const categoryColors = {
  Community: '#6366f1', Sports: '#ef4444', Arts: '#f59e0b',
  Education: '#8b5cf6', Health: '#14b8a6', Social: '#ec4899', Other: '#64748b'
};

export default function Calendar({ currentDate, events, view, onDayClick, onEventClick }) {
  if (view === 'list') return <ListView events={events} onEventClick={onEventClick} />;

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const today = new Date();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];
  // Prev month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, currentMonth: false, date: new Date(year, month - 1, daysInPrevMonth - i) });
  }
  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, currentMonth: true, date: new Date(year, month, d) });
  }
  // Next month padding
  let next = 1;
  while (cells.length < 42) {
    cells.push({ day: next++, currentMonth: false, date: new Date(year, month + 1, next - 1) });
  }

  const getEventsForDay = (date) => {
    return events.filter(e => {
      const ed = new Date(e.date);
      return ed.getDate() === date.getDate() &&
             ed.getMonth() === date.getMonth() &&
             ed.getFullYear() === date.getFullYear();
    });
  };

  const isToday = (date) =>
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  return (
    <div className="calendar">
      <div className="cal-grid-header">
        {DAYS.map(d => <div key={d} className="day-label">{d}</div>)}
      </div>
      <div className="cal-grid">
        {cells.map((cell, i) => {
          const dayEvents = getEventsForDay(cell.date);
          return (
            <div
              key={i}
              className={`cal-cell ${!cell.currentMonth ? 'other-month' : ''} ${isToday(cell.date) ? 'today' : ''}`}
              onClick={() => cell.currentMonth && onDayClick(cell.date)}
            >
              <span className="day-num">{cell.day}</span>
              <div className="day-events">
                {dayEvents.slice(0, 3).map(event => (
                  <div
                    key={event._id}
                    className="event-chip"
                    style={{ '--event-color': categoryColors[event.category] || '#6366f1' }}
                    onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
                    title={event.title}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="more-events">+{dayEvents.length - 3} more</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ListView({ events, onEventClick }) {
  if (events.length === 0) return (
    <div className="empty-state">
      <p>🗓 No events this month</p>
    </div>
  );

  return (
    <div className="list-view">
      {events.map(event => {
        const d = new Date(event.date);
        return (
          <div key={event._id} className="list-event" onClick={() => onEventClick(event)}
            style={{ '--event-color': categoryColors[event.category] || '#6366f1' }}>
            <div className="list-date">
              <span className="list-day">{d.getDate()}</span>
              <span className="list-month">{MONTHS[d.getMonth()].slice(0,3)}</span>
            </div>
            <div className="list-bar" style={{ background: categoryColors[event.category] }}></div>
            <div className="list-info">
              <h3>{event.title}</h3>
              <div className="list-meta">
                {event.time && <span>⏰ {event.time}</span>}
                {event.location && <span>📍 {event.location}</span>}
                <span className="list-cat">{event.category}</span>
              </div>
            </div>
            <div className="list-attendees">
              <span>👥</span>
              <span>{event.attendees}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
