import React, { useState, useEffect } from 'react';
import { logSteps, getTodaySteps, getStepHistory, deleteStep } from '../services/api';

const GOAL = 10000;

export default function StepsPage({ user }) {
  const [steps, setSteps] = useState('');
  const [todayLog, setTodayLog] = useState(null);
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => {
    getTodaySteps(user.id).then(r => setTodayLog(r.data.log?.stepCount ? r.data.log : null)).catch(() => {});
    getStepHistory(user.id).then(r => setHistory(r.data)).catch(() => {});
  };
  useEffect(() => { load(); }, [user.id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await logSteps({ userId: user.id, stepCount: parseInt(steps) });
      setMsg('Steps saved! 👟'); setSteps(''); load();
    } catch { setMsg('Error saving'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const remove = async (id) => { await deleteStep(id); load(); };

  const count = todayLog?.stepCount || 0;
  const pct = Math.min((count / GOAL) * 100, 100);

  return (
    <div>
      <div className="topbar"><div><h1>👟 Step Counter</h1><p>Track your daily activity</p></div></div>
      {msg && <div className={`alert ${msg.includes('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>Today's Steps</h3>
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <div style={{ fontSize: '3.5rem', fontWeight: 700, color: 'var(--primary)' }}>{count.toLocaleString()}</div>
            <div style={{ color: 'var(--text-light)', marginBottom: 16 }}>of {GOAL.toLocaleString()} goal</div>
            <div className="progress-bar-wrap" style={{ height: 14 }}>
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div style={{ marginTop: 8, fontSize: '0.85rem', color: 'var(--text-light)' }}>{Math.round(pct)}% complete</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
            {[['🔥', `${(count * 0.04).toFixed(0)} kcal`, 'Burned'], ['📍', `${(count * 0.000762).toFixed(2)} km`, 'Distance']].map(([icon, val, label]) => (
              <div key={label} style={{ textAlign: 'center', padding: 12, background: 'var(--accent)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '1.4rem' }}>{icon}</div>
                <div style={{ fontWeight: 700, color: 'var(--primary)' }}>{val}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{label}</div>
              </div>
            ))}
          </div>

          <form onSubmit={submit}>
            <div className="form-group">
              <label>Log Steps</label>
              <input type="number" placeholder="Enter step count" value={steps} onChange={e => setSteps(e.target.value)} required min="1" />
            </div>
            <button className="btn btn-primary btn-block" type="submit">💾 Save Steps</button>
          </form>
        </div>

        <div className="card">
          <h3>📋 Step History</h3>
          {history.length === 0 ? <p style={{ color: 'var(--text-light)' }}>No step logs yet.</p> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Steps</th><th>Calories</th><th>Distance</th><th></th></tr></thead>
                <tbody>
                  {history.map(s => (
                    <tr key={s.id}>
                      <td>{s.logDate}</td>
                      <td><strong>{s.stepCount?.toLocaleString()}</strong></td>
                      <td>{s.caloriesBurned?.toFixed(0)} kcal</td>
                      <td>{s.distanceKm?.toFixed(2)} km</td>
                      <td><button className="btn btn-danger btn-sm" onClick={() => remove(s.id)}>🗑</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
