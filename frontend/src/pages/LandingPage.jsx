import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-header-inner">
          <div className="landing-logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--primary)" />
              <path d="M8 22V10l8 6-8 6z" fill="white" />
              <path d="M18 22V10l8 6-8 6z" fill="rgba(255,255,255,0.6)" />
            </svg>
            <span>Scholar<span className="logo-accent">AI</span></span>
          </div>
          <nav className="landing-nav">
            <Link to="/dashboard/mcp" className="btn btn-mcp">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              Portal MCP
            </Link>
            <Link to="/login" className="btn btn-outline">Iniciar Sesión</Link>
            <Link to="/register" className="btn btn-primary">Registrarse</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="hero-bg-glow" />
          <div className="hero-content">
            <span className="hero-badge">Asistente IA para Ciencias de Datos</span>
            <h1 className="hero-title">
              Bienvenido al <span className="hero-accent">Asistente</span> Académico IA
            </h1>
            <p className="hero-subtitle">
              Potencia tu aprendizaje con inteligencia artificial. Explora documentos,
              haz preguntas y descubre conocimiento de forma inteligente.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Comenzar ahora
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Ya tengo cuenta
              </Link>
            </div>
          </div>
        </section>

        <section className="landing-features">
          <div className="features-grid">
            <div className="feature-chip">
              <div className="feature-icon-brain">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a4 4 0 014 4c0 1.1-.4 2.1-1.1 2.8l1.1 4.2H8l1.1-4.2A4 4 0 0112 2z" />
                  <path d="M8 13h8" /><path d="M8 17h6" /><path d="M10 21h4" />
                </svg>
              </div>
              <div>
                <h3>Mapeo Cognitivo</h3>
                <p>Visualiza las conexiones entre conceptos y construye mapas mentales de tu material de estudio.</p>
              </div>
            </div>
            <div className="feature-chip">
              <div className="feature-icon-search">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
              </div>
              <div>
                <h3>Búsqueda Semántica</h3>
                <p>Encuentra información relevante en tus documentos usando lenguaje natural, no solo palabras clave.</p>
              </div>
            </div>
            <div className="feature-chip">
              <div className="feature-icon-rag">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <div>
                <h3>RAG Inteligente</h3>
                <p>Generación aumentada por recuperación: respuestas precisas basadas en tus propios documentos.</p>
              </div>
            </div>
            <div className="feature-chip">
              <div className="feature-icon-mcp">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 3 21 3 21 8" />
                  <line x1="4" y1="20" x2="21" y2="3" />
                  <polyline points="21 16 21 21 16 21" />
                  <line x1="15" y1="15" x2="21" y2="21" />
                  <line x1="4" y1="4" x2="9" y2="9" />
                </svg>
              </div>
              <div>
                <h3>Protocolo MCP</h3>
                <p>Arquitectura modular que conecta herramientas de IA para un flujo de trabajo inteligente y escalable.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-cta">
          <div className="cta-card">
            <h2>Transforma tu forma de estudiar</h2>
            <p>Sube tus documentos, haz preguntas en lenguaje natural y deja que la IA te ayude a descubrir el conocimiento que necesitas.</p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Empieza gratis
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--primary)" />
              <path d="M8 22V10l8 6-8 6z" fill="white" />
              <path d="M18 22V10l8 6-8 6z" fill="rgba(255,255,255,0.6)" />
            </svg>
            <span>ScholarAI</span>
          </div>
          <div className="footer-links">
            <Link to="#">Términos de servicio</Link>
            <Link to="#">Política de privacidad</Link>
            <Link to="#">Contacto</Link>
          </div>
          <p className="footer-copy">&copy; {new Date().getFullYear()} ScholarAI. Proyecto académico &mdash; Ciencia de Datos &amp; Machine Learning.</p>
        </div>
      </footer>
    </div>
  );
}
