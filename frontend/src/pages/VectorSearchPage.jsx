import { useState } from 'react';

const results = [
  {
    id: 1,
    type: 'Artículo de Investigación',
    date: 'Publicado el 14 Mayo, 2024',
    title: 'Modelos de Lenguaje Masivos en la Bioinformática: Una Revisión Sistemática',
    match: '98.4',
    matchClass: 'match-green',
    quote: '...la aplicación de arquitecturas basadas en transformers ha permitido una aceleración sin precedentes en la predicción del plegamiento de proteínas, superando en un 34% los modelos previos de búsqueda de patrones lineales...',
    meta: [
      { icon: 'person', text: 'Dr. Chen et al.' },
      { icon: 'bookmark', text: 'Oxford Press' },
    ],
  },
  {
    id: 2,
    type: 'Tesis Doctoral',
    date: 'Aceptada en 2023',
    title: 'Optimización de Bases de Datos Vectoriales para Consultas de Baja Latencia',
    match: '92.1',
    matchClass: 'match-blue',
    quote: '...el uso de cuantización de producto (PQ) reduce significativamente la huella de memoria sin sacrificar excesivamente la precisión en la recuperación del vecino más cercano...',
    meta: [
      { icon: 'person', text: 'MSc. Sofia Petrov' },
      { icon: 'school', text: 'MIT' },
    ],
  },
  {
    id: 3,
    type: 'White Paper',
    date: 'Publicado el 12 Dic, 2022',
    title: 'Escalabilidad de RAG en Entornos Corporativos Distribuidos',
    match: '85.0',
    matchClass: 'match-gray',
    quote: '...implementar un pipeline de Retrieval-Augmented Generation requiere una orquestación precisa entre la base de datos de conocimiento y el motor de inferencia...',
    meta: [
      { icon: 'business_center', text: 'TechCorp Research' },
    ],
  },
];

export default function VectorSearchPage() {
  const [query, setQuery] = useState('');

  return (
    <div className="vs-page">
      <section className="vs-hero">
        <h2>Exploración Semántica</h2>
        <p>Localice conceptos, relaciones y fragmentos específicos a través de toda su biblioteca académica utilizando modelos de lenguaje avanzados.</p>
        <div className="vs-search-wrapper">
          <div className="vs-search-glow" />
          <div className="vs-search-box">
            <span className="material-symbols-outlined vs-search-icon">search</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Realizar búsqueda semántica..."
            />
            <button className="vs-search-btn" disabled={!query.trim()}>
              <span>Buscar</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
        <div className="vs-trends">
          <span>Tendencias:</span>
          <a href="#" onClick={(e) => e.preventDefault()}>Implicaciones éticas de la IA</a>
          <span className="vs-trends-dot">•</span>
          <a href="#" onClick={(e) => e.preventDefault()}>Redes neuronales recurrentes</a>
          <span className="vs-trends-dot">•</span>
          <a href="#" onClick={(e) => e.preventDefault()}>Análisis de sentimiento masivo</a>
        </div>
      </section>

      <div className="vs-layout">
        <aside className="vs-filters">
          <div className="vs-filter-section">
            <h3>Filtrar por Tipo</h3>
            <div className="vs-checkbox-list">
              <label className="vs-checkbox">
                <input type="checkbox" />
                <span>Artículos Científicos</span>
                <span className="vs-count">124</span>
              </label>
              <label className="vs-checkbox">
                <input type="checkbox" defaultChecked />
                <span>Tesis Doctorales</span>
                <span className="vs-count">42</span>
              </label>
              <label className="vs-checkbox">
                <input type="checkbox" />
                <span>Patentes Técnicas</span>
                <span className="vs-count">18</span>
              </label>
              <label className="vs-checkbox">
                <input type="checkbox" />
                <span>Libros Blancos</span>
                <span className="vs-count">7</span>
              </label>
            </div>
          </div>

          <div className="vs-filter-section">
            <h3>Rango de Fecha</h3>
            <select className="vs-select">
              <option>Últimos 12 meses</option>
              <option>Últimos 5 años</option>
              <option>Cualquier fecha</option>
              <option>Rango personalizado</option>
            </select>
            <div className="vs-date-range">
              <input type="text" placeholder="2023" />
              <span>—</span>
              <input type="text" placeholder="2024" />
            </div>
          </div>

          <div className="vs-filter-section">
            <h3>Similitud Mínima</h3>
            <input type="range" className="vs-range" min="70" max="100" />
            <div className="vs-range-labels">
              <span>70%</span>
              <span>100%</span>
            </div>
          </div>

          <div className="vs-cta-card">
            <div className="vs-cta-content">
              <h4>Análisis en Lote</h4>
              <p>¿Desea comparar múltiples documentos simultáneamente?</p>
              <button>Iniciar Proceso</button>
            </div>
            <div className="vs-cta-bg-icon">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
          </div>
        </aside>

        <div className="vs-results">
          <div className="vs-results-header">
            <p><strong>2,412</strong> resultados encontrados en <strong>0.42s</strong></p>
            <div className="vs-sort">
              <span>Ordenar por:</span>
              <button className="vs-sort-btn">
                Relevancia
                <span className="material-symbols-outlined">expand_more</span>
              </button>
            </div>
          </div>

          {results.map((r) => (
            <article key={r.id} className="vs-card">
              <div className="vs-card-top">
                <div>
                  <div className="vs-card-badges">
                    <span className="vs-type-badge">{r.type}</span>
                    <span className="vs-date">{r.date}</span>
                  </div>
                  <h3>{r.title}</h3>
                </div>
                <div className={`vs-match ${r.matchClass}`}>
                  <span className="material-symbols-outlined">analytics</span>
                  <span>{r.match}% Match</span>
                </div>
              </div>
              <div className="vs-quote">
                <span className="material-symbols-outlined vs-quote-icon">format_quote</span>
                {r.quote}
              </div>
              <div className="vs-card-bottom">
                <div className="vs-meta">
                  {r.meta.map((m, i) => (
                    <span key={i} className="vs-meta-item">
                      <span className="material-symbols-outlined">{m.icon}</span>
                      <span>{m.text}</span>
                    </span>
                  ))}
                </div>
                <div className="vs-actions">
                  <button className="vs-action-outline">Ver Documento</button>
                  <button className="vs-action-primary">
                    <span>Usar en respuesta</span>
                  </button>
                </div>
              </div>
            </article>
          ))}

          <nav className="vs-pagination">
            <button className="vs-page-btn">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="vs-page-btn active">1</button>
            <button className="vs-page-btn">2</button>
            <button className="vs-page-btn">3</button>
            <span className="vs-page-ellipsis">...</span>
            <button className="vs-page-btn">24</button>
            <button className="vs-page-btn">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
