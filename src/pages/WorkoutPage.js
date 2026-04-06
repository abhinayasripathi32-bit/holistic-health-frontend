import React, { useState, useEffect } from 'react';
import { logWorkout, getTodayWorkouts, getWorkoutHistory, deleteWorkout } from '../services/api';

const workoutTypes = ['Running', 'Walking', 'Cycling', 'Gym', 'Yoga', 'Swimming', 'Dancing', 'Others'];
const workoutIcons = { Running: '🏃', Walking: '🚶', Cycling: '🚴', Gym: '🏋️', Yoga: '🧘', Swimming: '🏊', Dancing: '💃', Others: '⚡' };

export default function WorkoutPage({ user }) {
  const [form, setForm] = useState({ workoutType: 'Running', durationMinutes: '', notes: '' });
  const [today, setToday] = useState([]);
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => {
    getTodayWorkouts(user.id).then(r => setToday(r.data)).catch(() => {});
    getWorkoutHistory(user.id).then(r => setHistory(r.data)).catch(() => {});
  };
  useEffect(() => { load(); }, [user.id]);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await logWorkout({ userId: user.id, ...form, durationMinutes: parseInt(form.durationMinutes) });
      setMsg('Workout logged! 🏋️'); setForm({ workoutType: 'Running', durationMinutes: '', notes: '' });
      load();
    } catch { setMsg('Error saving'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const remove = async (id) => { await deleteWorkout(id); load(); };
  const totalCalToday = today.reduce((s, w) => s + (w.caloriesBurned || 0), 0);
  const totalMinToday = today.reduce((s, w) => s + (w.durationMinutes || 0), 0);

  return (
    <div>
      <div className="topbar"><div><h1>🏋️ Workout Tracker</h1><p>Log your exercise sessions</p></div></div>
      {msg && <div className={`alert ${msg.includes('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>Log Workout</h3>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-mid)', marginBottom: 8 }}>Select Type</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {workoutTypes.map(t => (
                <button key={t} onClick={() => setForm({ ...form, workoutType: t })}
                  style={{ padding: '10px 4px', borderRadius: 8, border: `2px solid ${form.workoutType === t ? 'var(--primary)' : 'var(--border)'}`,
                    background: form.workoutType === t ? 'var(--accent)' : 'transparent', cursor: 'pointer', textAlign: 'center', transition: 'var(--transition)' }}>
                  <div style={{ fontSize: '1.3rem' }}>{workoutIcons[t]}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-mid)', marginTop: 2 }}>{t}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={submit}>
            <div className="form-group">
              <label>Duration (minutes)</label>
              <input type="number" name="durationMinutes" placeholder="e.g. 45" value={form.durationMinutes} onChange={handle} required min="1" />
            </div>
            <div className="form-group">
              <label>Notes (optional)</label>
              <textarea name="notes" rows={2} placeholder="How was the workout?" value={form.notes} onChange={handle}
                style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--cream)', color: 'var(--text-dark)', fontFamily: 'inherit', resize: 'vertical' }} />
            </div>
            <button className="btn btn-primary btn-block" type="submit">💾 Log Workout</button>
          </form>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <h3>Today's Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              {[['🏃', today.length, 'Sessions'], ['⏱️', `${totalMinToday}m`, 'Duration'], ['🔥', `${totalCalToday.toFixed(0)}`, 'Calories']].map(([icon, val, label]) => (
                <div key={label} style={{ textAlign: 'center', padding: 12, background: 'var(--accent)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '1.4rem' }}>{icon}</div>
                  <div style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.1rem' }}>{val}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>📋 Workout History</h3>
            {history.length === 0 ? <p style={{ color: 'var(--text-light)' }}>No workouts logged yet.</p> : (
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Date</th><th>Type</th><th>Duration</th><th>Calories</th><th></th></tr></thead>
                  <tbody>
                    {history.slice(0, 10).map(w => (
                      <tr key={w.id}>
                        <td>{w.logDate}</td>
                        <td>{workoutIcons[w.workoutType]} {w.workoutType}</td>
                        <td>{w.durationMinutes} min</td>
                        <td>{w.caloriesBurned?.toFixed(0)} kcal</td>
                        <td><button className="btn btn-danger btn-sm" onClick={() => remove(w.id)}>🗑</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
