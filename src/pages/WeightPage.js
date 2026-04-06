import React, { useState, useEffect } from 'react';
import { logWeight, getWeightHistory, deleteWeight } from '../services/api';

export default function WeightPage({ user }) {
  const [form, setForm] = useState({ weight: '', targetWeight: '' });
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => getWeightHistory(user.id).then(r => setHistory(r.data)).catch(() => {});
  useEffect(() => { load(); }, [user.id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await logWeight({ userId: user.id, weight: parseFloat(form.weight), targetWeight: form.targetWeight ? parseFloat(form.targetWeight) : null });
      setMsg('Weight logged! 📉'); setForm({ weight: '', targetWeight: '' }); load();
    } catch { setMsg('Error saving'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const remove = async (id) => { await deleteWeight(id); load(); };

  const latest = history[0]?.weight;
  const prev = history[1]?.weight;
  const diff = latest && prev ? (latest - prev).toFixed(1) : null;
  const target = history[0]?.targetWeight;

  return (
    <div>
      <div className="topbar"><div><h1>📉 Weight Tracker</h1><p>Monitor your weight progress</p></div></div>
      {msg && <div className={`alert ${msg.includes('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>Log Weight</h3>
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Current Weight (kg)</label>
              <input type="number" step="0.1" placeholder="e.g. 72.5" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Target Weight (kg) — optional</label>
              <input type="number" step="0.1" placeholder="e.g. 68.0" value={form.targetWeight} onChange={e => setForm({ ...form, targetWeight: e.target.value })} />
            </div>
            <button className="btn btn-primary btn-block" type="submit">💾 Log Weight</button>
          </form>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 20 }}>
            {[
              ['⚖️', latest ? `${latest} kg` : '—', 'Current'],
              ['🎯', target ? `${target} kg` : '—', 'Target'],
              ['📊', diff ? `${diff > 0 ? '+' : ''}${diff} kg` : '—', 'Change'],
            ].map(([icon, val, label]) => (
              <div key={label} style={{ textAlign: 'center', padding: 12, background: 'var(--accent)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '1.3rem' }}>{icon}</div>
                <div style={{ fontWeight: 700, color: label === 'Change' && diff > 0 ? '#f44336' : 'var(--primary)', fontSize: '1rem' }}>{val}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>📋 Weight History (Last 10)</h3>
          {history.length === 0 ? <p style={{ color: 'var(--text-light)' }}>No records yet.</p> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Weight</th><th>Target</th><th>Change</th><th></th></tr></thead>
                <tbody>
                  {history.map((w, i) => {
                    const change = i < history.length - 1 ? (w.weight - history[i + 1].weight).toFixed(1) : null;
                    return (
                      <tr key={w.id}>
                        <td>{w.logDate}</td>
                        <td><strong>{w.weight} kg</strong></td>
                        <td>{w.targetWeight ? `${w.targetWeight} kg` : '—'}</td>
                        <td>{change ? <span style={{ color: change > 0 ? '#f44336' : '#4caf50' }}>{change > 0 ? '▲' : '▼'} {Math.abs(change)}</span> : '—'}</td>
                        <td><button className="btn btn-danger btn-sm" onClick={() => remove(w.id)}>🗑</button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
