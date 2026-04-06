import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import BmiPage from './pages/BmiPage';
import WaterPage from './pages/WaterPage';
import SleepPage from './pages/SleepPage';
import StepsPage from './pages/StepsPage';
import CaloriePage from './pages/CaloriePage';
import WeightPage from './pages/WeightPage';
import WorkoutPage from './pages/WorkoutPage';
import MoodPage from './pages/MoodPage';
import AiAssistant from './pages/AiAssistant';
import AuthPage from './pages/AuthPage';

function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('hhUser');
    if (savedUser) setUser(JSON.parse(savedUser));
    const savedDark = localStorage.getItem('hhDark') === 'true';
    setDarkMode(savedDark);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('hhDark', darkMode);
  }, [darkMode]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('hhUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('hhUser');
  };

  if (!user) return <AuthPage onLogin={handleLogin} />;

  return (
    <Router>
      <div className="app-container">
        <Sidebar user={user} onLogout={handleLogout} darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/bmi" element={<BmiPage user={user} />} />
            <Route path="/water" element={<WaterPage user={user} />} />
            <Route path="/sleep" element={<SleepPage user={user} />} />
            <Route path="/steps" element={<StepsPage user={user} />} />
            <Route path="/calories" element={<CaloriePage user={user} />} />
            <Route path="/weight" element={<WeightPage user={user} />} />
            <Route path="/workout" element={<WorkoutPage user={user} />} />
            <Route path="/mood" element={<MoodPage user={user} />} />
            <Route path="/ai-assistant" element={<AiAssistant user={user} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
