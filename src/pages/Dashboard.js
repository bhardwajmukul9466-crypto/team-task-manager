import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../api';
import { CheckCircle, Clock, AlertCircle, ListTodo, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => { API.get('/tasks').then(res => setTasks(res.data)); }, []);

  const todo = tasks.filter(t => t.status === 'todo').length;
  const inProgress = tasks.filter(t => t.status === 'in_progress').length;
  const done = tasks.filter(t => t.status === 'done').length;
  const overdue = tasks.filter(t => t.due_date && new Date(t.due_date) < new Date() && t.status !== 'done').length;

  const stats = [
    { label: 'Todo', value: todo, color: '#6366f1', bg: '#eef2ff', icon: <ListTodo size={22} color="#6366f1" /> },
    { label: 'In Progress', value: inProgress, color: '#f59e0b', bg: '#fffbeb', icon: <TrendingUp size={22} color="#f59e0b" /> },
    { label: 'Completed', value: done, color: '#10b981', bg: '#ecfdf5', icon: <CheckCircle size={22} color="#10b981" /> },
    { label: 'Overdue', value: overdue, color: '#ef4444', bg: '#fef2f2', icon: <AlertCircle size={22} color="#ef4444" /> },
  ];

  const statusColors = { todo: '#6366f1', in_progress: '#f59e0b', done: '#10b981' };
  const statusBg = { todo: '#eef2ff', in_progress: '#fffbeb', done: '#ecfdf5' };

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Dashboard</h1>
            <p style={styles.subtitle}>Welcome back! Here's what's happening.</p>
          </div>
          <div style={styles.dateBox}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        </div>

        <div style={styles.statsGrid}>
          {stats.map(s => (
            <div key={s.label} style={styles.statCard}>
              <div style={{ ...styles.statIcon, background: s.bg }}>{s.icon}</div>
              <div>
                <div style={styles.statValue}>{s.value}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
              <div style={{ ...styles.statBar, background: s.bg }}>
                <div style={{ ...styles.statBarFill, background: s.color, width: `${Math.min((s.value / (tasks.length || 1)) * 100, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div style={styles.tableCard}>
          <div style={styles.tableHeader}>
            <h2 style={styles.tableTitle}>Recent Tasks</h2>
            <span style={styles.taskCount}>{tasks.length} total</span>
          </div>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th style={styles.th}>Task</th>
                <th style={styles.th}>Project</th>
                <th style={styles.th}>Assigned To</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Due Date</th>
              </tr>
            </thead>
            <tbody>
              {tasks.slice(0, 10).map(t => (
                <tr key={t.id} style={styles.row}>
                  <td style={styles.td}><span style={styles.taskTitle}>{t.title}</span></td>
                  <td style={styles.td}><span style={styles.projectTag}>{t.project_name}</span></td>
                  <td style={styles.td}>
                    <div style={styles.assignee}>
                      <div style={styles.assigneeAvatar}>{t.assigned_name?.charAt(0) || '?'}</div>
                      {t.assigned_name || 'Unassigned'}
                    </div>
                  </td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge, color: statusColors[t.status], background: statusBg[t.status] }}>
                      {t.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={{ color: t.due_date && new Date(t.due_date) < new Date() && t.status !== 'done' ? '#ef4444' : '#666' }}>
                      {t.due_date ? new Date(t.due_date).toLocaleDateString() : '—'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {tasks.length === 0 && <div style={styles.empty}>No tasks yet. Create one in the Tasks page!</div>}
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
  dateBox: { background: '#fff', padding: '10px 16px', borderRadius: '10px', fontSize: '13px', color: '#666', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' },
  statCard: {
    background: '#fff', borderRadius: '16px', padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex',
    alignItems: 'center', gap: '16px', position: 'relative', overflow: 'hidden'
  },
  statIcon: { width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  statValue: { fontSize: '28px', fontWeight: '700', color: '#1a1f2e' },
  statLabel: { fontSize: '13px', color: '#888', marginTop: '2px' },
  statBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', borderRadius: '0 0 16px 16px' },
  statBarFill: { height: '100%', borderRadius: '0 0 16px 16px', transition: 'width 0.5s ease' },
  tableCard: { background: '#fff', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' },
  tableHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #f0f0f0' },
  tableTitle: { fontSize: '16px', fontWeight: '600', color: '#1a1f2e' },
  taskCount: { background: '#f0f0f0', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', color: '#666' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#fafafa' },
  th: { padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' },
  row: { borderBottom: '1px solid #f8f8f8', transition: 'background 0.15s' },
  td: { padding: '14px 24px', fontSize: '14px', color: '#444' },
  taskTitle: { fontWeight: '500', color: '#1a1f2e' },
  projectTag: { background: '#f0f4ff', color: '#6366f1', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' },
  assignee: { display: 'flex', alignItems: 'center', gap: '8px' },
  assigneeAvatar: {
    width: '26px', height: '26px', borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '11px', fontWeight: '600'
  },
  badge: { padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500', textTransform: 'capitalize' },
  empty: { textAlign: 'center', padding: '40px', color: '#aaa', fontSize: '14px' }
};