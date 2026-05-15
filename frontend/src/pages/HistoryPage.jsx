import { useState, useEffect } from 'react';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

export default function HistoryPage() {
  const [entries, setEntries] = useState([]);
  const [selected, setSelected] = useState(null);
  const { addNotification } = useNotification();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await api.get('/history/');
      setEntries(data);
    } catch {}
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diffH = Math.floor((now - d) / 3600000);
    if (diffH < 1) return 'Hace unos minutos';
    if (diffH < 24) return `Hace ${diffH} horas`;
    if (diffH < 48) return 'Ayer';
    return d.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const parseSources = (sourcesStr) => {
    try {
      const parsed = JSON.parse(sourcesStr);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const deleteEntry = async (e, id) => {
    e.stopPropagation();
    try {
      await api.delete(`/history/${id}`);
      setEntries((prev) => prev.filter((e) => e.id !== id));
      if (selected?.id === id) setSelected(null);
      addNotification('Consulta eliminada del historial', 'success');
    } catch {
      addNotification('Error al eliminar', 'error');
    }
  };

  return (
    <div className="history-page">
      <div className="history-header">
        <div>
          <h2>Pantalla de Historial</h2>
          <p>Access and manage your previous research queries, AI analyses, and generated documents from the last 30 days.</p>
        </div>
        <div className="history-filters">
          <div className="history-filter-btn">
            <span className="material-symbols-outlined">calendar_today</span>
            <span>Últimos 7 días</span>
            <span className="material-symbols-outlined">expand_more</span>
          </div>
          <div className="history-filter-btn">
            <span className="material-symbols-outlined">filter_list</span>
            <span>Filtrar por fuente</span>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="history-modal-overlay" onClick={() => setSelected(null)}>
          <div className="history-modal" onClick={(e) => e.stopPropagation()}>
            <div className="history-modal-header">
              <h3>Detalle de Consulta</h3>
              <button className="history-modal-close" onClick={() => setSelected(null)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="history-modal-body">
              <section>
                <h4>Consulta Original</h4>
                <p>{selected.question}</p>
              </section>
              <div className="history-modal-divider" />
              <section>
                <h4>Respuesta del Bibliotecario Digital</h4>
                <div className="history-modal-answer">{selected.answer}</div>
              </section>
              {selected.sources && parseSources(selected.sources).length > 0 && (
                <section className="history-modal-sources">
                  <h4>Bibliografía Consultada</h4>
                  <div className="history-modal-source-list">
                    {parseSources(selected.sources).map((src, i) => (
                      <div key={i} className="history-modal-source-item">
                        <span className="material-symbols-outlined">menu_book</span>
                        <span>{src.document || src.documento || 'Documento'}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
            <div className="history-modal-footer">
              <button className="history-btn-danger" onClick={(e) => deleteEntry(e, selected.id)}>
                Eliminar Registro
              </button>
              <button className="history-btn-primary">Continuar Conversación</button>
            </div>
          </div>
        </div>
      )}

      {entries.length === 0 ? (
        <div className="history-empty">
          <p>No hay consultas en el historial</p>
          <p>Las preguntas que hagas en el Chat IA aparecerán aquí.</p>
        </div>
      ) : (
        <div className="history-list">
          {entries.map((entry, idx) => {
            const sources = entry.sources ? parseSources(entry.sources) : [];
            return (
              <div key={entry.id} className={`history-card ${idx === 0 ? 'history-card-wide' : ''} ${idx === 1 ? 'history-card-compact' : ''}`}>
                {idx === 0 && (
                  /* Wide entry with question/answer/sources */
                  <div>
                    <div className="history-card-top">
                      <div className="history-card-user">
                        <div className="history-card-icon" style={{ background: 'var(--primary-container)' }}>
                          <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>psychology</span>
                        </div>
                        <div>
                          <h3>{entry.question?.substring(0, 50)}</h3>
                          <p>{formatDateTime(entry.created_at)}</p>
                        </div>
                      </div>
                      <div className="history-card-actions">
                        <button className="history-action-btn" title="Eliminar" onClick={(e) => deleteEntry(e, entry.id)}>
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </div>
                    <div className="history-card-body">
                      <div className="history-card-qa">
                        <div className="history-card-section">
                          <span className="history-card-label">Pregunta:</span>
                          <p className="history-card-question">{entry.question}</p>
                        </div>
                        <div className="history-card-section">
                          <span className="history-card-label">Respuesta:</span>
                          <p className="history-card-answer">{entry.answer?.substring(0, 300)}</p>
                        </div>
                      </div>
                      {sources.length > 0 && (
                        <div className="history-card-sources">
                          <p className="history-card-label">Fuentes utilizadas ({sources.length})</p>
                          {sources.slice(0, 2).map((src, i) => (
                            <div key={i} className="history-card-source-item">
                              <span className="material-symbols-outlined">article</span>
                              <span>{src.document || src.documento || 'Documento'}</span>
                            </div>
                          ))}
                          <button className="history-card-detail-btn" onClick={() => setSelected(entry)}>
                            Ver detalle
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {idx === 1 && (
                  /* Compact entry with left border */
                  <div className="history-card-compact-inner">
                    <div className="history-card-compact-left">
                      <div className="history-card-badges">
                        <span className="history-badge">Chat IA</span>
                        <span className="history-card-date">{formatDate(entry.created_at)}</span>
                      </div>
                      <h3>{entry.question?.substring(0, 60)}</h3>
                    </div>
                    <div className="history-card-compact-right">
                      <button className="history-card-view-btn" onClick={() => setSelected(entry)}>Ver detalle</button>
                      <button className="history-action-btn" title="Eliminar" onClick={(e) => deleteEntry(e, entry.id)}>
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </div>
                )}

                {idx > 1 && (
                  /* Simple row entry */
                  <div className="history-card-simple">
                    <div className="history-card-simple-left">
                      <span className="material-symbols-outlined">chat</span>
                      <div>
                        <p className="history-card-simple-q">{entry.question?.substring(0, 80)}</p>
                        <p className="history-card-date">{formatDateTime(entry.created_at)}</p>
                      </div>
                    </div>
                    <div className="history-card-simple-actions">
                      <span className="history-card-snippet">"{entry.answer?.substring(0, 40)}..."</span>
                      <button className="history-action-btn" title="Ver" onClick={() => setSelected(entry)}>
                        <span className="material-symbols-outlined">visibility</span>
                      </button>
                      <button className="history-action-btn" title="Eliminar" onClick={(e) => deleteEntry(e, entry.id)}>
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {entries.length > 0 && (
        <nav className="history-pagination">
          <button className="history-page-btn" disabled>
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="history-page-btn active">1</button>
          <button className="history-page-btn">2</button>
          <button className="history-page-btn">3</button>
          <button className="history-page-btn">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </nav>
      )}
    </div>
  );
}
