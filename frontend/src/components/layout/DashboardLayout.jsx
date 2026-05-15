import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { path: '/dashboard/documents', label: 'Documentos', icon: 'description' },
  { path: '/dashboard/chat', label: 'Chat IA', icon: 'chat' },
  { path: '/dashboard/flow', label: 'AI Flow', icon: 'account_tree' },
  { path: '/dashboard/search', label: 'Vector Search', icon: 'travel_explore' },
  { path: '/dashboard/history', label: 'Historial', icon: 'history' },
  { path: '/dashboard/mcp', label: 'Estado MCP', icon: 'settings_input_component' },
];

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="dash-shell">
      <aside className="dash-sidebar">
        <div className="dash-sidebar-brand">
          <h1>ScholarAI</h1>
          <p>Distinguished Librarian</p>
        </div>
        <nav className="dash-sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`dash-nav-item ${isActive(item.path) ? 'active' : ''}`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="dash-sidebar-footer">
          <button className="dash-new-btn" onClick={() => navigate('/dashboard/documents')}>
            New Analysis
          </button>
          <div className="dash-user">
            <div className="dash-user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="dash-user-info">
              <p className="dash-user-name">{user?.name || 'Usuario'}</p>
              <span className="dash-user-role">Administrator</span>
            </div>
            <button className="dash-logout-btn" onClick={handleLogout} title="Cerrar sesión">
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </aside>

      <header className="dash-topbar">
        <div className="dash-topbar-left">
          <h2>ScholarAI</h2>
          <nav className="dash-topbar-nav">
            <a href="#" className="active" onClick={(e) => e.preventDefault()}>Research</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Library</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Tools</a>
          </nav>
        </div>
        <div className="dash-topbar-right">
          <div className="dash-search">
            <span className="material-symbols-outlined">search</span>
            <input type="text" placeholder="Global search..." />
          </div>
          <button className="dash-icon-btn">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="dash-icon-btn">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        </div>
      </header>

      <main className="dash-main">
        <Outlet />
      </main>

      <button className="dash-fab" onClick={() => navigate('/dashboard/chat')}>
        <span className="material-symbols-outlined">chat</span>
      </button>
    </div>
  );
}
