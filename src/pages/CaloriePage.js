import React, { useState, useEffect } from 'react';
import { logCalorie, getTodayCalories, deleteCalorie } from '../services/api';

const GOAL = 2000;
const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];
const quickFoods = [
  { name: 'Apple', cal: 95, meal: 'Snacks' },
  { name: 'Banana', cal: 105, meal: 'Snacks' },
  { name: 'Oatmeal', cal: 150, meal: 'Breakfast' },
  { name: 'Chicken Breast', cal: 165, meal: 'Lunch' },
  { name: 'Rice (1 cup)', cal: 200, meal: 'Lunch' },
  { name: 'Salad', cal: 80, meal: 'Lunch' },
];

export default function CaloriePage({ user }) {
  const [form, setForm] = useState({ foodName: '', calories: '', mealType: 'Breakfast' });
  const [data, setData] = useState({ logs: [], totalCalories: 0 });
  const [msg, setMsg] = useState('');

  const load = () => getTodayCalories(user.id).then(r => setData(r.data)).catch(() => {});
  useEffect(() => { load(); }, [user.id]);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await logCalorie({ userId: user.id, foodName: form.foodName, calories: parseInt(form.calories), mealType: form.mealType });
      setMsg('Meal logged! 🍽️'); setForm({ foodName: '', calories: '', mealType: 'Breakfast' });
      load();
    } catch { setMsg('Error saving'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const addQuick = async (food) => {
    await logCalorie({ userId: user.id, foodName: food.name, calories: food.cal, mealType: food.meal });
    load();
  };

  const remove = async (id) => { await deleteCalorie(id); load(); };

  const pct = Math.min((data.totalCalories / GOAL) * 100, 100);
  const byMeal = mealTypes.reduce((acc, m) => {
    acc[m] = (data.logs || []).filter(l => l.mealType === m).reduce((s, l) => s + l.calories, 0);
    return acc;
  }, {});

  return (
    <div>
      <div className="topbar"><div><h1>🍽️ Calorie Tracker</h1><p>Monitor your daily nutrition</p></div></div>
      {msg && <div className={`alert ${msg.includes('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <div className="card">
          <h3>Today's Intake</h3>
          <div style={{ textAlign: 'center', margin: '16px 0' }}>
            <div style={{ fontSize: '3rem', fontWeight: 700, color: pct > 100 ? '#f44336' : 'var(--primary)' }}>{data.totalCalories}</div>
            <div style={{ color: 'var(--text-light)' }}>of {GOAL} kcal goal</div>
          </div>
          <div className="progress-bar-wrap" style={{ height: 12 }}>
            <div className="progress-bar-fill" style={{ width: `${pct}%`, background: pct > 100 ? '#f44336' : undefined }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
            {mealTypes.map(m => (
              <div key={m} style={{ padding: 10, background: 'var(--accent)', borderRadius: 8, textAlign: 'center' }}>
                <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--primary)' }}>{byMeal[m]} kcal</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{m}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Log Food</h3>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-mid)', marginBottom: 6, fontWeight: 500 }}>Quick Add</div>
            <div className="quick-btns">
              {quickFoods.map(f => <button key={f.name} className="quick-btn" onClick={() => addQuick(f)}>{f.name} ({f.cal})</button>)}
            </div>
          </div>
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Food Name</label>
              <input name="foodName" placeholder="e.g. Grilled Salmon" value={form.foodName} onChange={handle} required />
            </div>
            <div className="form-group">
              <label>Calories (kcal)</label>
              <input type="number" name="calories" placeholder="e.g. 250" value={form.calories} onChange={handle} required min="1" />
            </div>
            <div className="form-group">
              <label>Meal Type</label>
              <select name="mealType" value={form.mealType} onChange={handle}>
                {mealTypes.map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <button className="btn btn-primary btn-block" type="submit">💾 Log Meal</button>
          </form>
        </div>
      </div>

      <div className="card">
        <h3>Today's Food Log</h3>
        {(data.logs || []).length === 0 ? <p style={{ color: 'var(--text-light)' }}>No meals logged today.</p> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Food</th><th>Meal</th><th>Calories</th><th></th></tr></thead>
              <tbody>
                {(data.logs || []).map(l => (
                  <tr key={l.id}>
                    <td>{l.foodName}</td>
                    <td><span className="badge badge-green">{l.mealType}</span></td>
                    <td><strong>{l.calories} kcal</strong></td>
                    <td><button className="btn btn-danger btn-sm" onClick={() => remove(l.id)}>🗑</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
