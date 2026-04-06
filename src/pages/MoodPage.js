import React, { useState, useEffect } from 'react';
import { logMood, getMoodHistory, deleteMood } from '../services/api';

const moods = [
  { label: 'Excellent', emoji: '😄' }, { label: 'Good', emoji: '🙂' },
  { label: 'Neutral', emoji: '😐' }, { label: 'Bad', emoji: '😔' },
  { label: 'Awful', emoji: '😢' }, { label: 'Angry', emoji: '😠' },
  { label: 'Anxious', emoji: '😰' }, { label: 'Calm', emoji: '😌' },
];

export default function MoodPage({ user }) {
  const [selectedMood, setSelectedMood] = useState('');
  const [energy, setEnergy] = useState(5);
  const [notes, setNotes] = useState('');
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => getMoodHistory(user.id).then(r => setHistory(r.data)).catch(() => {});
  useEffect(() => { load(); }, [user.id]);

  const submit = async (e) => {
    e.preventDefault();
    if (!selectedMood) { setMsg('Please select a mood!'); return; }
    try {
      await logMood({ userId: user.id, mood: selectedMood, energyLevel: energy, notes });
      setMsg('Mood logged! 😊'); setSelectedMood(''); setEnergy(5); setNotes('');
      load();
    } catch { setMsg('Error saving'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const remove = async (id) => { await deleteMood(id); load(); };

  const moodEmoji = (m) => moods.find(x => x.label === m)?.emoji || '😐';

  return (
    <div>
      <div className="topbar"><div><h1>😊 Mood Tracker</h1><p>Track your daily emotional wellbeing</p></div></div>
      {msg && <div className={`alert ${msg.includes('Error') || msg.includes('select') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>How are you feeling today?</h3>
          <div className="mood-grid" style={{ marginBottom: 20 }}>
            {moods.map(m => (
              <div key={m.label} className={`mood-btn ${selectedMood === m.label ? 'selected' : ''}`}
                onClick={() => setSelectedMood(m.label)}>
                <span className="mood-emoji">{m.emoji}</span>
                {m.label}
              </div>
            ))}
          </div>

          <form onSubmit={submit}>
            <div className="form-group">
              <label>Energy Level: <strong style={{ color: 'var(--primary)' }}>{energy}/10</strong></label>
              <input type="range" min={1} max={10} value={energy} onChange={e => setEnergy(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--primary)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-light)' }}>
                <span>😴 Low</span><span>⚡ High</span>
              </div>
            </div>
            <div className="form-group">
              <label>Notes (optional)</label>
              <textarea rows={3} placeholder="How was your day? What's on your mind..."
                value={notes} onChange={e => setNotes(e.target.value)}
                style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--cream)', color: 'var(--text-dark)', fontFamily: 'inherit', resize: 'vertical' }} />
            </div>
            <button className="btn btn-primary btn-block" type="submit">💾 Log Mood</button>
          </form>
        </div>

        <div className="card">
          <h3>📋 Mood History</h3>
          {history.length === 0 ? <p style={{ color: 'var(--text-light)' }}>No mood logs yet.</p> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Mood</th><th>Energy</th><th>Notes</th><th></th></tr></thead>
                <tbody>
                  {history.map(m => (
                    <tr key={m.id}>
                      <td>{m.logDate}</td>
                      <td>{moodEmoji(m.mood)} {m.mood}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 100, overflow: 'hidden' }}>
                            <div style={{ width: `${(m.energyLevel / 10) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: 100 }} />
                          </div>
                          <span style={{ fontSize: '0.75rem' }}>{m.energyLevel}/10</span>
                        </div>
                      </td>
                      <td style={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.notes || '—'}</td>
                      <td><button className="btn btn-danger btn-sm" onClick={() => remove(m.id)}>🗑</button></td>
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
