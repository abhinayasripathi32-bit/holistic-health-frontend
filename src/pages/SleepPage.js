import React, { useState, useEffect } from 'react';
import { logSleep, getWeekSleep, getSleepHistory, deleteSleep } from '../services/api';

const qualities = ['Poor', 'Fair', 'Good', 'Excellent'];
const qualityBadge = { Poor: 'badge-red', Fair: 'badge-yellow', Good: 'badge-green', Excellent: 'badge-blue' };

export default function SleepPage({ user }) {
  const [form, setForm] = useState({ bedtime: '', wakeTime: '', sleepQuality: 'Good' });
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => getSleepHistory(user.id).then(r => setHistory(r.data)).catch(() => {});
  useEffect(() => { load(); }, [user.id]);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await logSleep({ userId: user.id, ...form });
      setMsg('Sleep logged! 😴'); setForm({ bedtime: '', wakeTime: '', sleepQuality: 'Good' });
      load();
    } catch { setMsg('Error saving'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const remove = async (id) => { await deleteSleep(id); load(); };

  const avgSleep = history.length > 0
    ? (history.slice(0, 7).reduce((a, b) => a + (b.hoursSlept || 0), 0) / Math.min(history.length, 7)).toFixed(1)
    : 0;

  return (
    <div>
      <div className="topbar"><div><h1>😴 Sleep Tracker</h1><p>Monitor your sleep patterns</p></div></div>
      {msg && <div className={`alert ${msg.includes('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>Log Sleep Session</h3>
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Bedtime</label>
              <input type="time" name="bedtime" value={form.bedtime} onChange={handle} required />
            </div>
            <div className="form-group">
              <label>Wake Time</label>
              <input type="time" name="wakeTime" value={form.wakeTime} onChange={handle} required />
            </div>
            <div className="form-group">
              <label>Sleep Quality</label>
              <select name="sleepQuality" value={form.sleepQuality} onChange={handle}>
                {qualities.map(q => <option key={q}>{q}</option>)}
              </select>
            </div>
            <button className="btn btn-primary btn-block" type="submit">💾 Save Sleep Log</button>
          </form>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
            <div style={{ padding: 14, background: 'var(--accent)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{avgSleep}h</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Avg (7 days)</div>
            </div>
            <div style={{ padding: 14, background: 'var(--accent)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{history[0]?.hoursSlept || 0}h</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Last Night</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>📋 Sleep History</h3>
          {history.length === 0 ? <p style={{ color: 'var(--text-light)' }}>No sleep logs yet.</p> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Bedtime</th><th>Wake</th><th>Hours</th><th>Quality</th><th></th></tr></thead>
                <tbody>
                  {history.map(s => (
                    <tr key={s.id}>
                      <td>{s.logDate}</td>
                      <td>{s.bedtime}</td>
                      <td>{s.wakeTime}</td>
                      <td><strong>{s.hoursSlept}h</strong></td>
                      <td><span className={`badge ${qualityBadge[s.sleepQuality] || 'badge-green'}`}>{s.sleepQuality}</span></td>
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
