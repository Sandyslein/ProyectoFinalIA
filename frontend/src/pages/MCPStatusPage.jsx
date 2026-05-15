import { useState, useEffect } from 'react';
import api from '../services/api';

const toolMeta = {
  search_documents: { icon: 'search', tags: ['Vector', 'Academic'], desc: 'Busca en la base de conocimientos académica utilizando filtros semánticos.' },
  summarize_document: { icon: 'crop_square', tags: ['GenAI', 'Context'], desc: 'Genera resúmenes ejecutivos con citas automáticas para documentos PDF extensos.' },
  ask_rag: { icon: 'quiz', tags: ['Active', 'RAG'], desc: 'Interfaz de preguntas y respuestas basada en Recuperación Aumentada por Generación.' },
  get_mcp_status: { icon: 'monitoring', tags: ['System', 'Stats'], desc: 'Consulta el estado detallado de salud y métricas de rendimiento del servidor MCP.' },
};

const defaultMeta = { icon: 'build', tags: ['Tool'], desc: 'Herramienta disponible del MCP Server.' };

export default function MCPStatusPage() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStatus = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/mcp/status');
      setStatus(data);
    } catch (err) {
      setError('No se puede conectar con el MCP Server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  return (
    <div className="mcp-page">
      <div className="mcp-hero-grid">
        <div className="mcp-hero-main">
          <div className="mcp-status-icon">
            <span className="material-symbols-outlined">hub</span>
            <div className={`mcp-live-dot ${status?.active ? 'green' : 'red'}`} />
          </div>
          <div className="mcp-status-info">
            <div className="mcp-status-title">
              <h2>Servidor MCP: {status?.active ? 'Activo' : 'Inactivo'}</h2>
              <span className={`mcp-live-badge ${status?.active ? 'green' : 'red'}`}>
                {status?.active ? 'LIVE' : 'OFFLINE'}
              </span>
            </div>
            <p className="mcp-status-sub">
              {status?.active
                ? 'Conexión establecida via WebSocket. Latencia actual: 24ms.'
                : 'Servidor no disponible. Verifica la conexión.'}
            </p>
          </div>
          <button className="mcp-test-btn" onClick={fetchStatus} disabled={loading}>
            <span className="material-symbols-outlined">bolt</span>
            {loading ? 'Conectando...' : 'Probar conexión MCP'}
          </button>
        </div>

        <div className="mcp-last-query">
          <p className="mcp-last-label">Última Consulta</p>
          <div className="mcp-last-content">
            <span className="material-symbols-outlined">history</span>
            <div>
              <h3>{status?.last_query ? status.last_query.split(':')[0] : '—'}</h3>
              <p>{status?.last_query || 'Ninguna consulta realizada aún'}</p>
              <div className="mcp-last-time">
                <span className="material-symbols-outlined">schedule</span>
                En tiempo real
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mcp-tools-section">
        <h3>
          <span className="material-symbols-outlined">build_circle</span>
          Herramientas Disponibles
        </h3>
        <div className="mcp-tools-grid">
          {status?.tools && status.tools.length > 0 ? (
            status.tools.map((tool, i) => {
              const meta = toolMeta[tool] || defaultMeta;
              return (
                <div key={i} className="mcp-tool-card">
                  <div className="mcp-tool-icon">
                    <span className="material-symbols-outlined">{meta.icon}</span>
                  </div>
                  <h4>{tool}</h4>
                  <p>{meta.desc}</p>
                  <div className="mcp-tool-tags">
                    {meta.tags.map((tag, j) => (
                      <span key={j}>{tag}</span>
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="mcp-tools-empty">No hay herramientas registradas en el servidor MCP.</p>
          )}
        </div>
      </div>

      <div className="mcp-logs-section">
        <div className="mcp-logs-header">
          <div className="mcp-logs-dots">
            <span className="mcp-dot-red" />
            <span className="mcp-dot-yellow" />
            <span className="mcp-dot-green" />
          </div>
          <span className="mcp-logs-title">
            <span className="material-symbols-outlined">terminal</span>
            LOGS DEL SISTEMA
          </span>
          <div className="mcp-logs-actions">
            <span className="mcp-logs-stream">Streaming active...</span>
            <button className="mcp-logs-dl">
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </div>
        <div className="mcp-logs-body">
          {status?.logs && status.logs.length > 0 ? (
            status.logs.map((log, i) => (
              <div key={i} className="mcp-log-entry">
                {log}
              </div>
            ))
          ) : (
            <div className="mcp-log-entry">
              <span className="mcp-log-info">[INFO]</span>
              Sin logs disponibles del servidor MCP.
            </div>
          )}
          {error && (
            <div className="mcp-log-entry">
              <span className="mcp-log-warn">[WARN]</span>
              {error}
            </div>
          )}
        </div>
      </div>

      <div className="mcp-info-card">
        <div className="mcp-info-icon">
          <span className="material-symbols-outlined">info</span>
        </div>
        <div className="mcp-info-text">
          <h5>Optimización de Recursos AI</h5>
          <p>Su instancia de ScholarAI está configurada para priorizar la precisión académica sobre la velocidad de respuesta. Puede ajustar estas preferencias en la configuración de la herramienta.</p>
        </div>
        <button className="mcp-info-btn">Ver Configuración</button>
      </div>
    </div>
  );
}
