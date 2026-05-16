import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api';
import { LogIn, Mail, Lock } from 'lucide-react';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/auth/login', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <div style={styles.leftContent}>
          <div style={styles.logo}>TM</div>
          <h1 style={styles.heroTitle}>Team Task Manager</h1>
          <p style={styles.heroSub}>Manage projects, assign tasks, and track progress with your team — all in one place.</p>
          <div style={styles.features}>
            {['Role-based access control', 'Real-time task tracking', 'Project & team management'].map(f => (
              <div key={f} style={styles.feature}>
                <div style={styles.featureDot} />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={styles.right}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <LogIn size={28} color="#6366f1" />
            <h2 style={styles.title}>Welcome back</h2>
            <p style={styles.cardSub}>Sign in to your account</p>
          </div>
          {error && <div style={styles.error}>{error}</div>}
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
              <div style={styles.inputWrap}>
                <Mail size={16} color="#aaa" style={styles.inputIcon} />
                <input style={styles.input} placeholder="you@example.com" type="email"
                  onChange={e => setForm({...form, email: e.target.value})} required />
              </div>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrap}>
                <Lock size={16} color="#aaa" style={styles.inputIcon} />
                <input style={styles.input} placeholder="••••••••" type="password"
                  onChange={e => setForm({...form, password: e.target.value})} required />
              </div>
            </div>
            <button style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p style={styles.switch}>Don't have an account? <Link to="/register" style={styles.link}>Register</Link></p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', minHeight: '100vh' },
  left: {
    flex: 1, background: 'linear-gradient(135deg, #1a1f2e 0%, #2d3561 50%, #1a1f2e 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px'
  },
  leftContent: { maxWidth: '400px' },
  logo: {
    width: '56px', height: '56px', borderRadius: '16px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontWeight: '800', fontSize: '20px', marginBottom: '24px'
  },
  heroTitle: { fontSize: '36px', fontWeight: '800', color: '#fff', lineHeight: 1.2, marginBottom: '16px' },
  heroSub: { color: 'rgba(255,255,255,0.6)', fontSize: '16px', lineHeight: 1.6, marginBottom: '32px' },
  features: { display: 'flex', flexDirection: 'column', gap: '12px' },
  feature: { display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.8)', fontSize: '14px' },
  featureDot: { width: '8px', height: '8px', borderRadius: '50%', background: '#a78bfa', flexShrink: 0 },
  right: { width: '480px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px', background: '#f5f6fa' },
  card: { background: '#fff', borderRadius: '20px', padding: '40px', width: '100%', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
  cardHeader: { textAlign: 'center', marginBottom: '28px' },
  title: { fontSize: '24px', fontWeight: '700', color: '#1a1f2e', marginTop: '12px' },
  cardSub: { color: '#888', fontSize: '14px', marginTop: '4px' },
  error: { background: '#fef2f2', color: '#ef4444', padding: '12px', borderRadius: '8px', fontSize: '14px', marginBottom: '16px', textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#444' },
  inputWrap: { position: 'relative' },
  inputIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' },
  input: { width: '100%', padding: '11px 12px 11px 36px', border: '1.5px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
  btn: {
    width: '100%', padding: '13px', marginTop: '8px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', border: 'none', borderRadius: '10px',
    cursor: 'pointer', fontSize: '15px', fontWeight: '600'
  },
  switch: { textAlign: 'center', fontSize: '14px', marginTop: '20px', color: '#666' },
  link: { color: '#6366f1', fontWeight: '600', textDecoration: 'none' }
};