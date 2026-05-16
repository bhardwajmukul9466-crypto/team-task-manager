import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api';
import { UserPlus, Mail, Lock, User, Shield } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'member' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/auth/register', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <div style={styles.leftContent}>
          <div style={styles.logo}>TM</div>
          <h1 style={styles.heroTitle}>Join your team today</h1>
          <p style={styles.heroSub}>Create your account and start collaborating with your team on projects and tasks.</p>
        </div>
      </div>
      <div style={styles.right}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <UserPlus size={28} color="#6366f1" />
            <h2 style={styles.title}>Create account</h2>
            <p style={styles.cardSub}>Fill in your details to get started</p>
          </div>
          {error && <div style={styles.error}>{error}</div>}
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <div style={styles.inputWrap}>
                <User size={16} color="#aaa" style={styles.inputIcon} />
                <input style={styles.input} placeholder="John Doe"
                  onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
            </div>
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
            <div style={styles.inputGroup}>
              <label style={styles.label}>Role</label>
              <div style={styles.roleGrid}>
                {['member', 'admin'].map(r => (
                  <div key={r} onClick={() => setForm({...form, role: r})}
                    style={{ ...styles.roleCard, ...(form.role === r ? styles.roleCardActive : {}) }}>
                    <Shield size={18} color={form.role === r ? '#6366f1' : '#aaa'} />
                    <span style={{ fontSize: '13px', fontWeight: '500', textTransform: 'capitalize' }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>
            <button style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <p style={styles.switch}>Already have an account? <Link to="/login" style={styles.link}>Sign in</Link></p>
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
  heroSub: { color: 'rgba(255,255,255,0.6)', fontSize: '16px', lineHeight: 1.6 },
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
  roleGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
  roleCard: {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '12px',
    border: '1.5px solid #e5e7eb', borderRadius: '10px', cursor: 'pointer'
  },
  roleCardActive: { border: '1.5px solid #6366f1', background: '#eef2ff' },
  btn: {
    width: '100%', padding: '13px', marginTop: '8px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', border: 'none', borderRadius: '10px',
    cursor: 'pointer', fontSize: '15px', fontWeight: '600'
  },
  switch: { textAlign: 'center', fontSize: '14px', marginTop: '20px', color: '#666' },
  link: { color: '#6366f1', fontWeight: '600', textDecoration: 'none' }
};