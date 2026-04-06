import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', icon: '🏠', label: 'Dashboard' },
  { path: '/bmi', icon: '⚖️', label: 'BMI Calculator' },
  { path: '/water', icon: '💧', label: 'Water Tracker' },
  { path: '/sleep', icon: '😴', label: 'Sleep Tracker' },
  { path: '/steps', icon: '👟', label: 'Step Counter' },
  { path: '/calories', icon: '🍽️', label: 'Calorie Tracker' },
  { path: '/weight', icon: '📉', label: 'Weight Tracker' },
  { path: '/workout', icon: '🏋️', label: 'Workout Tracker' },
  { path: '/mood', icon: '😊', label: 'Mood Tracker' },
  { path: '/ai-assistant', icon: '🤖', label: 'AI Assistant' },
];

export default function Sidebar({ user, onLogout, darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>🌿 Holistic Health</h2>
        <span>Welcome, {user?.fullName || user?.username}</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <div
            key={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          <button className="toggle-btn" style={{ flex: 1 }} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
        <button className="btn btn-outline btn-block btn-sm" onClick={onLogout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
