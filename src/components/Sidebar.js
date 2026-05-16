import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut, User } from 'lucide-react';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/login'); };

  const links = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/projects', icon: <FolderKanban size={20} />, label: 'Projects' },
    { to: '/tasks', icon: <CheckSquare size={20} />, label: 'Tasks' },
  ];

  return (
    <div style={styles.sidebar}>
      <div style={styles.brand}>
        <div style={styles.brandIcon}>TM</div>
        <span style={styles.brandText}>TaskManager</span>
      </div>

      <div style={styles.userCard}>
        <div style={styles.avatar}>{user?.name?.charAt(0).toUpperCase()}</div>
        <div>
          <div style={styles.userName}>{user?.name}</div>
          <div style={styles.userRole}>{user?.role}</div>
        </div>
      </div>

      <nav style={styles.nav}>
        {links.map(link => (
          <Link key={link.to} to={link.to} style={{
            ...styles.navLink,
            ...(location.pathname === link.to ? styles.navLinkActive : {})
          }}>
            {link.icon}
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <button onClick={handleLogout} style={styles.logout}>
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: '240px', minHeight: '100vh', background: 'linear-gradient(180deg, #1a1f2e 0%, #2d3561 100%)',
    display: 'flex', flexDirection: 'column', padding: '24px 16px', position: 'fixed', left: 0, top: 0, zIndex: 100
  },
  brand: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px', padding: '0 8px' },
  brandIcon: {
    width: '36px', height: '36px', borderRadius: '10px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontWeight: 'bold', fontSize: '14px'
  },
  brandText: { color: '#fff', fontSize: '18px', fontWeight: '700' },
  userCard: {
    display: 'flex', alignItems: 'center', gap: '12px',
    background: 'rgba(255,255,255,0.08)', borderRadius: '12px',
    padding: '12px', marginBottom: '24px'
  },
  avatar: {
    width: '38px', height: '38px', borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontWeight: 'bold', fontSize: '16px', flexShrink: 0
  },
  userName: { color: '#fff', fontWeight: '600', fontSize: '14px' },
  userRole: {
    color: '#a78bfa', fontSize: '11px', textTransform: 'uppercase',
    letterSpacing: '0.5px', marginTop: '2px'
  },
  nav: { display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 },
  navLink: {
    display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
    borderRadius: '10px', color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
    fontSize: '14px', fontWeight: '500', transition: 'all 0.2s'
  },
  navLinkActive: {
    background: 'rgba(255,255,255,0.15)', color: '#fff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
  },
  logout: {
    display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px',
    background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: '10px', color: '#f87171', cursor: 'pointer', fontSize: '14px',
    fontWeight: '500', marginTop: 'auto'
  }
};