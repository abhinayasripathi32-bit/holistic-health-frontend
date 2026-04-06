import React, { useState, useEffect } from 'react';
import { logWater, getTodayWater, deleteWater } from '../services/api';

const GOAL = 2500;
const quickAmounts = [150, 200, 250, 350, 500];

export default function WaterPage({ user }) {
  const [data, setData] = useState({ logs: [], totalMl: 0 });
  const [custom, setCustom] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => getTodayWater(user.id).then(r => setData(r.data)).catch(() => {});
  useEffect(() => { load(); }, [user.id]);

  const add = async (ml) => {
    try {
      await logWater({ userId: user.id, amountMl: ml });
      setMsg(`Added ${ml}ml! 💧`); load();
    } catch { setMsg('Error'); }
    setTimeout(() => setMsg(''), 2500);
  };

  const remove = async (id) => { await deleteWater(id); load(); };
  const pct = Math.min((data.totalMl / GOAL) * 100, 100);
  const r = 70; const circ = 2 * Math.PI * r;

  return (
    <div>
      <div className="topbar"><div><h1>💧 Water Tracker</h1><p>Stay hydrated throughout the day</p></div></div>
      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="grid-2">
        <div className="card" style={{ textAlign: 'center' }}>
          <h3>Today's Hydration</h3>
          <div className="circular-progress" style={{ margin: '20px auto' }}>
            <svg width="170" height="170">
              <circle cx="85" cy="85" r={r} fill="none" stroke="var(--border)" strokeWidth="12" />
              <circle cx="85" cy="85" r={r} fill="none" stroke="var(--primary)" strokeWidth="12"
                strokeDasharray={circ} strokeDashoffset={circ - (pct / 100) * circ}
                strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
            </svg>
            <div className="cp-value">
              <div className="cp-number">{(data.totalMl / 1000).toFixed(1)}L</div>
              <div className="cp-label">of 2.5L</div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div className="progress-bar-wrap"><div className="progress-bar-fill" style={{ width: `${pct}%` }} /></div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: 6 }}>{Math.round(pct)}% of daily goal</div>
          </div>

          <h3>Quick Add</h3>
          <div className="quick-btns" style={{ justifyContent: 'center' }}>
            {quickAmounts.map(ml => <button key={ml} className="quick-btn" onClick={() => add(ml)}>{ml}ml</button>)}
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <input type="number" className="form-group" style={{ flex: 1 }} placeholder="Custom ml..."
              value={custom} onChange={e => setCustom(e.target.value)}
            />
            <button className="btn btn-primary" onClick={() => { if (custom) { add(parseInt(custom)); setCustom(''); } }}>Add</button>
          </div>
        </div>

        <div className="card">
          <h3>Today's Log</h3>
          {data.logs.length === 0 ? <p style={{ color: 'var(--text-light)' }}>No water logged yet today.</p> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Time</th><th>Amount</th><th></th></tr></thead>
                <tbody>
                  {data.logs.map(l => (
                    <tr key={l.id}>
                      <td>{new Date(l.loggedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                      <td><strong>{l.amountMl} ml</strong></td>
                      <td><button className="btn btn-danger btn-sm" onClick={() => remove(l.id)}>🗑</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div style={{ marginTop: 16, padding: 12, background: 'var(--accent)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-mid)' }}>
            💡 Tip: Drink a glass of water first thing in the morning to kickstart your metabolism!
          </div>
        </div>
      </div>
    </div>
  );
}
