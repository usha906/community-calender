import React from 'react';
import './Header.css';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function Header({ currentDate, setCurrentDate, view, setView, onNewEvent }) {
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };
  const goToday = () => setCurrentDate(new Date());

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">Community<em>Calendar</em></span>
        </div>
      </div>

      <div className="header-center">
        <button className="nav-btn" onClick={prevMonth}>‹</button>
        <div className="month-display">
          <h1>{MONTHS[currentDate.getMonth()]}</h1>
          <span className="year">{currentDate.getFullYear()}</span>
        </div>
        <button className="nav-btn" onClick={nextMonth}>›</button>
        <button className="today-btn" onClick={goToday}>Today</button>
      </div>

      <div className="header-right">
        <div className="view-toggle">
          <button className={`vt-btn ${view === 'month' ? 'active' : ''}`} onClick={() => setView('month')}>Month</button>
          <button className={`vt-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>List</button>
        </div>
        <button className="btn btn-primary" onClick={onNewEvent}>
          <span>+</span> New Event
        </button>
      </div>
    </header>
  );
}
