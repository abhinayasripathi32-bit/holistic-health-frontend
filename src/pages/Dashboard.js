import React, { useEffect, useState } from 'react';
import { getTodayWater, getTodaySteps, getTodayCalories, getWeightHistory, getWeekSleep } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard({ user }) {
  const [water, setWater] = useState(0);
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [weight, setWeight] = useState(null);
  const [sleep, setSleep] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const uid = user.id;
    getTodayWater(uid).then(r => setWater(r.data.totalMl || 0)).catch(() => {});
    getTodaySteps(uid).then(r => setSteps(r.data.log?.stepCount || 0)).catch(() => {});
    getTodayCalories(uid).then(r => setCalories(r.data.totalCalories || 0)).catch(() => {});
    getWeightHistory(uid).then(r => setWeight(r.data[0]?.weight || null)).catch(() => {});
    getWeekSleep(uid).then(r => setSleep(r.data[0]?.hoursSlept || null)).catch(() => {});
  }, [user.id]);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const stats = [
    { icon: '💧', value: `${(water / 1000).toFixed(1)}L`, label: 'Water Today', goal: '/ 2.5L goal', path: '/water' },
    { icon: '👟', value: steps.toLocaleString(), label: 'Steps Today', goal: '/ 10,000 goal', path: '/steps' },
    { icon: '🔥', value: `${calories} kcal`, label: 'Calories Today', goal: '/ 2000 goal', path: '/calories' },
    { icon: '⚖️', value: weight ? `${weight} kg` : '—', label: 'Last Weight', goal: '', path: '/weight' },
    { icon: '😴', value: sleep ? `${sleep}h` : '—', label: 'Last Sleep', goal: '', path: '/sleep' },
    { icon: '🤖', value: 'Chat Now', label: 'AI Assistant', goal: 'Get health tips', path: '/ai-assistant' },
  ];

  const modules = [
    { icon: '⚖️', label: 'BMI Calculator', desc: 'Track your body mass index', path: '/bmi' },
    { icon: '💧', label: 'Water Tracker', desc: 'Monitor daily hydration', path: '/water' },
    { icon: '😴', label: 'Sleep Tracker', desc: 'Log sleep quality & hours', path: '/sleep' },
    { icon: '👟', label: 'Step Counter', desc: 'Daily activity tracking', path: '/steps' },
    { icon: '🍽️', label: 'Calorie Tracker', desc: 'Log meals & nutrition', path: '/calories' },
    { icon: '📉', label: 'Weight Tracker', desc: 'Monitor weight progress', path: '/weight' },
    { icon: '🏋️', label: 'Workout Tracker', desc: 'Log exercise sessions', path: '/workout' },
    { icon: '😊', label: 'Mood Tracker', desc: 'Track emotional wellness', path: '/mood' },
  ];

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.fullName?.split(' ')[0] || user?.username}! 👋</h1>
          <p>{today}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate(s.path)}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            {s.goal && <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: 2 }}>{s.goal}</div>}
          </div>
        ))}
      </div>

      {/* Progress Summary */}
      <div className="card" style={{ marginBottom: 28 }}>
        <h3>📊 Today's Progress</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { label: 'Hydration', val: Math.min((water / 2500) * 100, 100), color: '#2196f3' },
            { label: 'Steps', val: Math.min((steps / 10000) * 100, 100), color: '#4caf50' },
            { label: 'Calories', val: Math.min((calories / 2000) * 100, 100), color: '#ff9800' },
          ].map((p, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-mid)', fontWeight: 500 }}>{p.label}</span>
                <span style={{ color: 'var(--text-light)' }}>{Math.round(p.val)}%</span>
              </div>
              <div className="progress-bar-wrap">
                <div className="progress-bar-fill" style={{ width: `${p.val}%`, background: p.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modules Grid */}
      <div className="card">
        <h3>🏃 Quick Access</h3>
        <div className="grid-4">
          {modules.map((m, i) => (
            <div key={i} onClick={() => navigate(m.path)}
              style={{ padding: '16px', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', cursor: 'pointer', transition: 'var(--transition)', textAlign: 'center' }}
              onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'}
              onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{m.icon}</div>
              <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-dark)' }}>{m.label}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: 4 }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
