import React, { useState, useEffect } from 'react';
import { saveBmi, getBmiHistory, deleteBmi } from '../services/api';

export default function BmiPage({ user }) {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => getBmiHistory(user.id).then(r => setHistory(r.data)).catch(() => {});
  useEffect(() => { load(); }, [user.id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await saveBmi({ userId: user.id, weight: parseFloat(weight), height: parseFloat(height) });
      setMsg('BMI saved!'); setWeight(''); setHeight('');
      load();
    } catch { setMsg('Error saving BMI'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const remove = async (id) => { await deleteBmi(id); load(); };

  const badgeClass = (cat) => {
    if (cat === 'Normal') return 'badge-green';
    if (cat === 'Underweight') return 'badge-blue';
    if (cat === 'Overweight') return 'badge-yellow';
    return 'badge-red';
  };

  return (
    <div>
      <div className="topbar"><div><h1>⚖️ BMI Calculator</h1><p>Track your Body Mass Index</p></div></div>
      {msg && <div className={`alert ${msg.includes('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}

      <div className="grid-2">
        <div className="card">
          <h3>Calculate BMI</h3>
          <form onSubmit={submit}>
            <div className="form-group">
              <label>Weight (kg)</label>
              <input type="number" step="0.1" placeholder="e.g. 70" value={weight} onChange={e => setWeight(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Height (m)</label>
              <input type="number" step="0.01" placeholder="e.g. 1.75" value={height} onChange={e => setHeight(e.target.value)} required />
            </div>
            <button className="btn btn-primary btn-block" type="submit">Calculate & Save</button>
          </form>

          {/* BMI Scale */}
          <div style={{ marginTop: 20, padding: 16, background: 'var(--accent)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontWeight: 600, marginBottom: 10, fontSize: '0.875rem' }}>BMI Scale</div>
            {[['< 18.5', 'Underweight', 'badge-blue'], ['18.5 – 24.9', 'Normal', 'badge-green'], ['25 – 29.9', 'Overweight', 'badge-yellow'], ['≥ 30', 'Obese', 'badge-red']].map(([range, label, cls]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.82rem' }}>
                <span style={{ color: 'var(--text-mid)' }}>{range}</span>
                <span className={`badge ${cls}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>📋 BMI History</h3>
          {history.length === 0 ? <p style={{ color: 'var(--text-light)' }}>No records yet.</p> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Weight</th><th>Height</th><th>BMI</th><th>Category</th><th></th></tr></thead>
                <tbody>
                  {history.map(r => (
                    <tr key={r.id}>
                      <td>{new Date(r.recordedAt).toLocaleDateString()}</td>
                      <td>{r.weight} kg</td>
                      <td>{r.height} m</td>
                      <td><strong>{r.bmiValue}</strong></td>
                      <td><span className={`badge ${badgeClass(r.category)}`}>{r.category}</span></td>
                      <td><button className="btn btn-danger btn-sm" onClick={() => remove(r.id)}>🗑</button></td>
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
