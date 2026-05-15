import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-blobs" />
      <main className="login-main">
        <div className="login-container">
          <div className="login-brand-section">
            <div className="login-brand-header">
              <div className="login-brand-icon">
                <span className="material-symbols-outlined">auto_stories</span>
              </div>
              <h1 className="login-brand-name">ScholarAI</h1>
            </div>
            <h2 className="login-brand-tagline">La sabiduría de siglos, impulsada por IA.</h2>
            <p className="login-brand-desc">
              Accede a tu biblioteca personal de investigación y potencia tus descubrimientos con nuestro Bibliotecario Digital Distinguido.
            </p>
            <div className="login-brand-card">
              <div className="login-brand-card-bg-icon">
                <span className="material-symbols-outlined">temp_preferences_custom</span>
              </div>
              <div className="login-brand-card-content">
                <span className="login-brand-card-badge">PRÓXIMA SESIÓN</span>
                <h3>Análisis de Vectores Avanzado</h3>
                <p>Optimiza tus búsquedas semánticas con nuevos modelos de lenguaje.</p>
              </div>
            </div>
          </div>

          <div className="login-form-section">
            <div className="login-form-header-mobile">
              <div className="login-brand-icon-sm">
                <span className="material-symbols-outlined">auto_stories</span>
              </div>
              <h2>ScholarAI</h2>
            </div>

            <div className="login-form-header">
              <h2>Bienvenido de nuevo</h2>
              <p>Ingresa tus credenciales para acceder a tu panel de investigación.</p>
            </div>

            {error && (
              <div className="login-error">
                <span className="material-symbols-outlined">error</span>
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="email">Correo electrónico</label>
                <div className="login-input-wrapper">
                  <span className="material-symbols-outlined login-input-icon">mail</span>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@universidad.edu"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <div className="login-field-header">
                  <label htmlFor="password">Contraseña</label>
                  <a href="#" className="login-forgot" onClick={(e) => e.preventDefault()}>¿Olvidaste tu contraseña?</a>
                </div>
                <div className="login-input-wrapper">
                  <span className="material-symbols-outlined login-input-icon">lock</span>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="login-toggle-pw"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? 'visibility' : 'visibility_off'}
                    </span>
                  </button>
                </div>
              </div>

              <button type="submit" className="login-submit" disabled={loading}>
                {loading ? 'Ingresando...' : 'Ingresar'}
                <span className="material-symbols-outlined">login</span>
              </button>

              <div className="login-divider">
                <span>O continúa con</span>
              </div>

              <div className="login-social">
                <button type="button" className="login-social-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </button>
                <button type="button" className="login-social-btn">
                  <span className="material-symbols-outlined">terminal</span>
                  Institucional
                </button>
              </div>
            </form>

            <div className="login-switch">
              <p>
                ¿No tienes cuenta?
                <Link to="/register">
                  Regístrate
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
