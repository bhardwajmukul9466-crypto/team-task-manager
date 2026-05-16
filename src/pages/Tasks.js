import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, X, Calendar, User, FolderKanban } from 'lucide-react';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', due_date: '', project_id: '', assigned_to: '' });
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const { user } = useAuth();

  useEffect(() => {
    API.get('/tasks').then(res => setTasks(res.data));
    API.get('/projects').then(res => setProjects(res.data));
    API.get('/users').then(res => setUsers(res.data));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/tasks', form);
      setTasks([res.data, ...tasks]);
      setShowForm(false);
      setForm({ title: '', description: '', due_date: '', project_id: '', assigned_to: '' });
    } catch (err) { alert(err.response?.data?.error || 'Error'); }
  };

  const handleStatus = async (id, status) => {
    const res = await API.patch(`/tasks/${id}/status`, { status });
    setTasks(tasks.map(t => t.id === id ? { ...t, status: res.data.status } : t));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await API.delete(`/tasks/${id}`);
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);
  const statusColors = { todo: { color: '#6366f1', bg: '#eef2ff' }, in_progress: { color: '#f59e0b', bg: '#fffbeb' }, done: { color: '#10b981', bg: '#ecfdf5' } };

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Tasks</h1>
            <p style={styles.subtitle}>{tasks.length} total tasks</p>
          </div>
          {user?.role === 'admin' && (
            <button style={styles.btn} onClick={() => setShowForm(true)}>
              <Plus size={16} /> New Task
            </button>
          )}
        </div>

        <div style={styles.filters}>
          {['all', 'todo', 'in_progress', 'done'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ ...styles.filterBtn, ...(filter === f ? styles.filterActive : {}) }}>
              {f === 'all' ? 'All' : f.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
              <span style={styles.filterCount}>
                {f === 'all' ? tasks.length : tasks.filter(t => t.status === f).length}
              </span>
            </button>
          ))}
        </div>

        {showForm && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h3 style={styles.modalTitle}>Create New Task</h3>
                <button onClick={() => setShowForm(false)} style={styles.closeBtn}><X size={20} /></button>
              </div>
              <form onSubmit={handleCreate} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Task Title</label>
                  <input style={styles.input} placeholder="e.g. Design homepage mockup"
                    onChange={e => setForm({...form, title: e.target.value})} required />
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Description</label>
                  <textarea style={{ ...styles.input, height: '80px', resize: 'none' }}
                    placeholder="Task details..."
                    onChange={e => setForm({...form, description: e.target.value})} />
                </div>
                <div style={styles.row2}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Due Date</label>
                    <input style={styles.input} type="date"
                      onChange={e => setForm({...form, due_date: e.target.value})} />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Project</label>
                    <select style={styles.input} onChange={e => setForm({...form, project_id: e.target.value})} required>
                      <option value="">Select project</option>
                      {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Assign To</label>
                  <select style={styles.input} onChange={e => setForm({...form, assigned_to: e.target.value})}>
                    <option value="">Unassigned</option>
                    {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                </div>
                <div style={styles.modalActions}>
                  <button type="button" onClick={() => setShowForm(false)} style={styles.cancelBtn}>Cancel</button>
                  <button type="submit" style={styles.submitBtn}>Create Task</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div style={styles.taskList}>
          {filtered.map(t => {
            const sc = statusColors[t.status];
            const isOverdue = t.due_date && new Date(t.due_date) < new Date() && t.status !== 'done';
            return (
              <div key={t.id} style={styles.taskCard}>
                <div style={{ ...styles.taskStatus, background: sc.bg }}>
                  <select value={t.status} onChange={e => handleStatus(t.id, e.target.value)}
                    style={{ ...styles.statusSelect, color: sc.color }}>
                    <option value="todo">Todo</option>
                    <option value="in_progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
                <div style={styles.taskBody}>
                  <div style={styles.taskTop}>
                    <h3 style={styles.taskTitle}>{t.title}</h3>
                    {isOverdue && <span style={styles.overdueBadge}>Overdue</span>}
                  </div>
                  <div style={styles.taskMeta}>
                    <span style={styles.metaItem}><FolderKanban size={13} />{t.project_name}</span>
                    <span style={styles.metaItem}><User size={13} />{t.assigned_name || 'Unassigned'}</span>
                    {t.due_date && <span style={{ ...styles.metaItem, color: isOverdue ? '#ef4444' : '#888' }}>
                      <Calendar size={13} />{new Date(t.due_date).toLocaleDateString()}
                    </span>}
                  </div>
                </div>
                {user?.role === 'admin' && (
                  <button style={styles.deleteBtn} onClick={() => handleDelete(t.id)}><Trash2 size={15} /></button>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={styles.empty}>No tasks found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout: { display: 'flex', minHeight: '100vh' },
  main: { marginLeft: '240px', flex: 1, padding: '32px', background: '#f5f6fa' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' },
  title: { fontSize: '28px', fontWeight: '700', color: '#1a1f2e' },
  subtitle: { color: '#888', marginTop: '4px', fontSize: '14px' },
  btn: {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '14px'
  },
  filters: { display: 'flex', gap: '8px', marginBottom: '24px' },
  filterBtn: { padding: '8px 16px', border: '1.5px solid #e5e7eb', borderRadius: '20px', background: '#fff', cursor: 'pointer', fontSize: '13px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px', color: '#666' },
  filterActive: { border: '1.5px solid #6366f1', background: '#eef2ff', color: '#6366f1' },
  filterCount: { background: '#f0f0f0', padding: '1px 7px', borderRadius: '10px', fontSize: '11px' },
  taskList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  taskCard: { background: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  taskStatus: { padding: '6px 10px', borderRadius: '8px' },
  statusSelect: { border: 'none', background: 'transparent', fontWeight: '600', fontSize: '13px', cursor: 'pointer', outline: 'none' },
  taskBody: { flex: 1 },
  taskTop: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' },
  taskTitle: { fontSize: '15px', fontWeight: '600', color: '#1a1f2e' },
  overdueBadge: { background: '#fef2f2', color: '#ef4444', padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: '600' },
  taskMeta: { display: 'flex', gap: '16px' },
  metaItem: { display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#888' },
  deleteBtn: { background: '#fef2f2', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#ef4444', display: 'flex' },
  modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 },
  modal: { background: '#fff', borderRadius: '20px', padding: '32px', width: '500px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  modalTitle: { fontSize: '18px', fontWeight: '700', color: '#1a1f2e' },
  closeBtn: { background: '#f5f5f5', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', display: 'flex' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#444' },
  input: { padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box' },
  modalActions: { display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' },
  cancelBtn: { padding: '10px 20px', background: '#f5f5f5', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' },
  submitBtn: { padding: '10px 20px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' },
  empty: { textAlign: 'center', padding: '40px', color: '#aaa', fontSize: '14px' }
};