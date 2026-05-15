import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const weekDays = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom', 'Hoy'];
const barHeights = [40, 65, 85, 55, 95, 70, 45, 60];

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ docs: 0, chats: 0 });
  const [recentDocs, setRecentDocs] = useState([]);
  const [mcpStatus, setMcpStatus] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [docsRes, histRes, mcpRes] = await Promise.all([
          api.get('/documents/'),
          api.get('/history/'),
          api.get('/mcp/status').catch(() => null),
        ]);
        setStats({
          docs: docsRes.data.length || 0,
          chats: histRes.data.length || 0,
        });
        setRecentDocs((docsRes.data || []).slice(0, 4));
        setMcpStatus(mcpRes?.data);
      } catch {}
    };
    fetchData();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diffH = Math.floor((now - d) / 3600000);
    if (diffH < 1) return 'Hace unos minutos';
    if (diffH < 24) return `Hace ${diffH} horas`;
    if (diffH < 48) return 'Ayer';
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  const formatSize = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / 1048576).toFixed(1)}MB`;
  };

  const getDocIcon = (filename) => {
    const ext = filename?.split('.').pop()?.toLowerCase();
    if (ext === 'csv') return 'table_chart';
    if (ext === 'pdf') return 'picture_as_pdf';
    if (ext === 'docx') return 'description';
    return 'article';
  };

  const quickActions = [
    { label: 'Subir documento', icon: 'upload_file', path: '/dashboard/documents' },
    { label: 'Abrir chat IA', icon: 'auto_awesome', path: '/dashboard/chat' },
    { label: 'Ver historial', icon: 'history_edu', path: '/dashboard/history' },
    { label: 'Ver estado MCP', icon: 'dns', path: '/dashboard/mcp' },
  ];

  return (
    <>
      <div className="dash-header">
        <h2>Principal Dashboard</h2>
        <p>Welcome back, Distinguished Librarian. Here is your research overview.</p>
      </div>

      <div className="dash-metrics">
        <div className="dash-metric-card">
          <div className="dash-metric-icon" style={{ background: 'var(--primary-fixed)', color: 'var(--primary)' }}>
            <span className="material-symbols-outlined">description</span>
          </div>
          <span className="dash-metric-value">{stats.docs}</span>
          <span className="dash-metric-label">Documentos cargados</span>
        </div>
        <div className="dash-metric-card">
          <div className="dash-metric-icon" style={{ background: 'var(--primary-fixed)', color: 'var(--primary)' }}>
            <span className="material-symbols-outlined">forum</span>
          </div>
          <span className="dash-metric-value">{stats.chats}</span>
          <span className="dash-metric-label">Consultas realizadas</span>
        </div>
        <div className="dash-metric-card">
          <div className="dash-metric-header">
            <span className="dash-metric-label">Estado MCP Server</span>
            <span className={`dash-badge ${mcpStatus ? 'dash-badge-active' : 'dash-badge-inactive'}`}>
              {mcpStatus ? 'Activo' : 'Inactivo'}
            </span>
          </div>
          <div className="dash-metric-status">
            <span className={`dash-dot ${mcpStatus ? 'dash-dot-green' : 'dash-dot-red'}`} />
            <span>Sistemas {mcpStatus ? 'en línea' : 'desconectados'}</span>
          </div>
          <div className="dash-progress">
            <div className="dash-progress-fill dash-progress-green" style={{ width: mcpStatus ? '98%' : '0%' }} />
          </div>
        </div>
        <div className="dash-metric-card">
          <div className="dash-metric-header">
            <span className="dash-metric-label">Base Vectorial</span>
            <span className="dash-badge dash-badge-sync">Sincronizado</span>
          </div>
          <div className="dash-metric-status">
            <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#3b82f6' }}>sync</span>
            <span>Latencia: 12ms</span>
          </div>
          <div className="dash-progress">
            <div className="dash-progress-fill dash-progress-blue" style={{ width: '100%' }} />
          </div>
        </div>
      </div>

      <div className="dash-grid">
        <div className="dash-grid-main">
          <section>
            <h3 className="dash-section-title">Accesos Rápidos</h3>
            <div className="dash-quick-actions">
              {quickActions.map((action) => (
                <button key={action.path} className="dash-quick-btn" onClick={() => navigate(action.path)}>
                  <span className="material-symbols-outlined">{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="dash-chart-section">
            <div className="dash-chart-header">
              <div>
                <h3 className="dash-section-title">Actividad Reciente</h3>
                <p className="dash-chart-sub">Frecuencia de consultas y análisis</p>
              </div>
              <div className="dash-chart-tabs">
                <span className="active">Semana</span>
                <span>Mes</span>
              </div>
            </div>
            <div className="dash-chart">
              <div className="dash-chart-grid" />
              {barHeights.map((h, i) => (
                <div key={i} className="dash-bar" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="dash-chart-labels">
              {weekDays.map((d, i) => (
                <span key={i} className={i === weekDays.length - 1 ? 'today' : ''}>{d}</span>
              ))}
            </div>
          </section>
        </div>

        <div className="dash-grid-side">
          <section className="dash-recent-docs">
            <div className="dash-recent-header">
              <h3 className="dash-section-title">Documentos Recientes</h3>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/dashboard/documents'); }}>Ver todos</a>
            </div>
            <div className="dash-recent-list">
              {recentDocs.length === 0 ? (
                <p className="dash-empty">No hay documentos aún. Sube tu primer documento para empezar.</p>
              ) : (
                recentDocs.map((doc) => (
                  <div key={doc.id} className="dash-recent-item">
                    <div className="dash-recent-icon" style={{
                      background: doc.id % 2 === 0 ? 'var(--primary-container)' : 'var(--bg-input)',
                      color: doc.id % 2 === 0 ? 'var(--primary-fixed-dim)' : 'var(--text-secondary)',
                    }}>
                      <span className="material-symbols-outlined">{getDocIcon(doc.filename)}</span>
                    </div>
                    <div className="dash-recent-info">
                      <p className="dash-recent-name">{doc.filename}</p>
                      <p className="dash-recent-meta">{formatDate(doc.created_at)} &bull; {formatSize(doc.file_size)}</p>
                    </div>
                    <span className="material-symbols-outlined dash-recent-more">more_vert</span>
                  </div>
                ))
              )}
            </div>
            <div className="dash-recent-quote">
              <p>"La organización es la base de la inteligencia aplicada."</p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
