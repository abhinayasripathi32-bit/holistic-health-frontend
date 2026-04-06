import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/api';

export default function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', password: '', email: '', fullName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      if (isLogin) {
        const res = await loginUser({ username: form.username, password: form.password });
        onLogin(res.data);
      } else {
        await registerUser(form);
        setIsLogin(true);
        setError('');
        alert('Registered successfully! Please login.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: '3rem', marginBottom: 8 }}>🌿</div>
          <h1>Holistic Health</h1>
          <p>Your AI-powered wellness companion</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={submit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input name="fullName" placeholder="John Doe" value={form.fullName} onChange={handle} required />
            </div>
          )}
          <div className="form-group">
            <label>Username</label>
            <input name="username" placeholder="Enter username" value={form.username} onChange={handle} required />
          </div>
          {!isLogin && (
            <div className="form-group">
              <label>Email</label>
              <input name="email" type="email" placeholder="john@email.com" value={form.email} onChange={handle} required />
            </div>
          )}
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" placeholder="Enter password" value={form.password} onChange={handle} required />
          </div>
          <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
            {loading ? '⏳ Please wait...' : isLogin ? '🔑 Login' : '🚀 Register'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, color: 'var(--text-light)', fontSize: '0.875rem' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span onClick={() => { setIsLogin(!isLogin); setError(''); }}
            style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}>
            {isLogin ? 'Register' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
}
