import { Link, useLocation, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Package, MessageSquare, LogOut, Globe
} from 'lucide-react';

export default function AdminLayout() {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/packages', label: 'Packages', icon: Package },
    { path: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  ];

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <img src="/logo-1.jpeg" alt="Shubh Holidays" />
          <span>Admin</span>
        </div>

        <nav className="admin-sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`admin-sidebar-link ${isActive(item.path) ? 'active' : ''}`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </Link>
          ))}

          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: 'var(--space-4) 0' }} />

          <Link to="/" className="admin-sidebar-link" target="_blank">
            <Globe size={18} />
            <span>View Site</span>
          </Link>
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <div style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
            {user?.name || 'Admin'}
          </div>
          <button
            onClick={() => { logout(); window.location.href = '/admin/login'; }}
            className="admin-sidebar-link"
            style={{ width: '100%', background: 'none', color: 'var(--color-warm)' }}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
