export default function AIFlowPage() {
  return (
    <div className="flow-page">
      <svg className="flow-bg-svg" viewBox="0 0 1200 600" preserveAspectRatio="none">
        <defs>
          <marker id="flowArrow" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
            <polygon fill="var(--border)" points="0 0, 10 3.5, 0 7" />
          </marker>
        </defs>
        <path className="flow-line" d="M0,100 L120,100" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M0,220 L120,220" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M140,140 L140,220 L60,220" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M280,100 L400,100" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M280,340 L400,340" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M560,100 L680,100" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M560,340 L680,340" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M840,100 L960,100" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M840,340 L960,340" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M1040,140 L1040,220 L1060,220" markerEnd="url(#flowArrow)" />
        <path className="flow-line" d="M1080,140 L1080,340" markerEnd="url(#flowArrow)" />
      </svg>

      <div className="flow-grid">
        <div className="flow-row">
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--primary-container)', color: 'var(--primary)' }}>
              <span className="material-symbols-outlined">person</span>
            </div>
            <h3>Usuario</h3>
            <p>Punto de entrada del investigador</p>
          </div>
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--bg-input)', color: 'var(--text)' }}>
              <span className="material-symbols-outlined">login</span>
            </div>
            <h3>Login</h3>
            <p>Autenticación JWT</p>
          </div>
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--primary-container)', color: 'var(--primary)' }}>
              <span className="material-symbols-outlined">upload_file</span>
            </div>
            <h3>Carga Docs</h3>
            <p>Ingesta de PDF, TXT, DOCX</p>
          </div>
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--bg-input)', color: 'var(--text)' }}>
              <span className="material-symbols-outlined">content_cut</span>
            </div>
            <h3>Chunking</h3>
            <p>Fragmentación semántica</p>
          </div>
        </div>

        <div className="flow-row">
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--primary-container)', color: 'var(--primary)' }}>
              <span className="material-symbols-outlined">database</span>
            </div>
            <h3>Base Vectorial</h3>
            <p>Indexación en ChromaDB</p>
          </div>
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--bg-input)', color: 'var(--text)' }}>
              <span className="material-symbols-outlined">auto_fix_high</span>
            </div>
            <h3>Embeddings</h3>
            <p>Representación matemática (Ada-002)</p>
          </div>
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--bg-input)', color: 'var(--text)' }}>
              <span className="material-symbols-outlined">quiz</span>
            </div>
            <h3>Pregunta</h3>
            <p>Consulta en lenguaje natural</p>
          </div>
          <div className="flow-card flow-card-highlight">
            <div className="flow-card-highlight-inner" />
            <div className="flow-icon" style={{ background: 'var(--primary)', color: 'white' }}>
              <span className="material-symbols-outlined">smart_toy</span>
            </div>
            <h3>Agente IA</h3>
            <p>Orquestador de razonamiento</p>
          </div>
        </div>

        <div className="flow-row">
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--bg-input)', color: 'var(--text)' }}>
              <span className="material-symbols-outlined">settings_input_component</span>
            </div>
            <h3>MCP Server</h3>
            <p>Protocolo de Contexto de Modelo</p>
          </div>
          <div className="flow-card">
            <div className="flow-icon" style={{ background: 'var(--bg-input)', color: 'var(--text)' }}>
              <span className="material-symbols-outlined">library_books</span>
            </div>
            <h3>RAG</h3>
            <p>Generación Aumentada por Recuperación</p>
          </div>
          <div className="flow-card flow-card-final">
            <div className="flow-final-bg-icon">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <div className="flow-final-icon">
              <span className="material-symbols-outlined">task_alt</span>
            </div>
            <div className="flow-final-text">
              <h3>Respuesta Final</h3>
              <p>Síntesis académica estructurada con citas verificadas y referencias cruzadas automáticas.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flow-stats">
        <div className="flow-stat">
          <div className="flow-stat-left">
            <span className="material-symbols-outlined">speed</span>
            <span>Latencia Media</span>
          </div>
          <span className="flow-stat-value">1.2s</span>
        </div>
        <div className="flow-stat">
          <div className="flow-stat-left">
            <span className="material-symbols-outlined">data_usage</span>
            <span>Tokens / Seg</span>
          </div>
          <span className="flow-stat-value">450</span>
        </div>
        <div className="flow-stat">
          <div className="flow-stat-left">
            <span className="material-symbols-outlined">verified_user</span>
            <span>Confiabilidad</span>
          </div>
          <span className="flow-stat-value flow-stat-green">99.8%</span>
        </div>
      </div>
    </div>
  );
}
