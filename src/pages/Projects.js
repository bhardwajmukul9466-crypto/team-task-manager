import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import { FolderKanban, Plus, Trash2, Users, X } from 'lucide-react';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', memberIds: [] });
  const [showForm, setShowForm] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    API.get('/projects').then(res => setProjects(res.data));
    API.get('/users').then(res => setUsers(res.data));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/projects', form);
      setProjects([res.data, ...projects]);
      setShowForm(false);
      setForm({ name: '', description: '', memberIds: [] });
    } catch (err) {
      alert(err.response?.data?.error || 'Error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await API.delete(`/projects/${id}`);
    setProjects(projects.filter(p => p.id !== id));
  };

  const colors = ['#667eea', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4'];

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Projects</h1>
            <p style={styles.subtitle}>{projects.length} active projects</p>
          </div>
          {user?.role === 'admin' && (
            <button style={styles.btn} onClick={() => setShowForm(true)}>
              <Plus size={16} /> New Project
            </button>
          )}
        </div>

        {showForm && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h3 style={styles.modalTitle}>Create New Project</h3>
                <button onClick={() => setShowForm(false)} style={styles.closeBtn}><X size={20} /></button>
              </div>
              <form onSubmit={handleCreate} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Project Name</label>
                  <input style={styles.input} placeholder="e.g. Website Redesign"
                    onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Description</label>
                  <textarea style={{ ...styles.input, height: '80px', resize: 'none' }}
                    placeholder="What's this project about?"
                    onChange={e => setForm({...form, description: e.target.value})} />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Add Members</label>
                  <select multiple style={{ ...styles.input, height: '100px' }}
                    onChange={e => setForm({...form, memberIds: Array.from(e.target.selectedOptions, o => o.value)})}>
                    {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
                  </select>
                  <small style={{ color: '#aaa', fontSize: '12px' }}>Hold Ctrl to select multiple</small>
                </div>
                <div style={styles.modalActions}>
                  <button type="button" onClick={() => setShowForm(false)} style={styles.cancelBtn}>Cancel</button>
                  <button type="submit" style={styles.submitBtn}>Create Project</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div style={styles.grid}>
          {projects.map((p, i) => (
            <div key={p.id} style={styles.card}>
              <div style={{ ...styles.cardTop, background: colors[i % colors.length] }}>
                <FolderKanban size={28} color="rgba(255,255,255,0.9)" />
                {user?.role === 'admin' && (
                  <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{p.name}</h3>
                <p style={styles.cardDesc}>{p.description || 'No description provided'}</p>
                <div style={styles.cardFooter}>
                  <div style={styles.memberCount}>
                    <Users size={14} color="#888" />
                    <span>Team project</span>
                  </div>
                  <span style={styles.cardDate}>{new Date(p.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
          {projects.length === 0 && (
            <div style={styles.empty}>
              <FolderKanban size={48} color="#ddd" />
              <p>No projects yet. Create your first one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout: { display: 'flex', minHeight: '100vh' },
  main: { marginLeft: '240px', flex: 1, padding: '32px', background: '#f5f6fa' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' },
  title: { fontSize: '28px', fontWeight: '700', color: '#1a1f2e' },
  subtitle: { color: '#888', marginTop: '4px', fontSize: '14px' },
  btn: {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '14px'
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
  card: { background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  cardTop: { padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  deleteBtn: { background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: '#fff', display: 'flex' },
  cardBody: { padding: '20px' },
  cardTitle: { fontSize: '16px', fontWeight: '700', color: '#1a1f2e', marginBottom: '8px' },
  cardDesc: { fontSize: '13px', color: '#888', lineHeight: 1.5, marginBottom: '16px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  memberCount: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#888' },
  cardDate: { fontSize: '12px', color: '#bbb' },
  modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 },
  modal: { background: '#fff', borderRadius: '20px', padding: '32px', width: '480px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  modalTitle: { fontSize: '18px', fontWeight: '700', color: '#1a1f2e' },
  closeBtn: { background: '#f5f5f5', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', display: 'flex' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#444' },
  input: { padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box' },
  modalActions: { display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' },
  cancelBtn: { padding: '10px 20px', background: '#f5f5f5', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' },
  submitBtn: { padding: '10px 20px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' },
  empty: { gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: '#ccc', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }
};