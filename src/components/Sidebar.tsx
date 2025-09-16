import React from 'react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="weather-icon">☀️</div>
        <h2>Hello Ux Hamza, Welcome Back!</h2>
      </div>
      
      <div className="user-profile">
        <div className="profile-picture">
          <div className="profile-avatar">👍</div>
        </div>
        <h3>Ux Hamza</h3>
        <button className="edit-button">Edit</button>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          <li className="nav-item active">
            <span className="nav-icon">📊</span>
            <span>Dashboard</span>
          </li>
          <li className="nav-item">
            <span className="nav-icon">📅</span>
            <span>Schedule</span>
          </li>
          <li className="nav-item">
            <span className="nav-icon">📍</span>
            <span>Location</span>
          </li>
          <li className="nav-item">
            <span className="nav-icon">📆</span>
            <span>Calendar</span>
          </li>
          <li className="nav-item">
            <span className="nav-icon">⚙️</span>
            <span>Setting</span>
          </li>
          <li className="nav-item">
            <span className="nav-icon">🚪</span>
            <span>Logout</span>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
