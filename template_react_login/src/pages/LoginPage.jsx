import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import apiClient from '../utils/apiClient';
import InstallAppModal from '../components/InstallAppModal';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: localStorage.getItem('saved_login_email') || '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    localStorage.getItem('remember_me') !== 'false'
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // PWA / App Install states
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    setIsIOS(/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    setIsAndroid(/Android/.test(ua));

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handlePromptInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setInstallModalOpen(false);
      }
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('reason') === 'session_expired') {
      setError('Sua sessão foi encerrada porque este usuário entrou em outro dispositivo.');
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiClient.post('/auth/signin', {
        email: formData.email.trim(),
        password: formData.password,
      });

      if (rememberMe) {
        localStorage.setItem('saved_login_email', formData.email.trim());
        localStorage.setItem('remember_me', 'true');
      } else {
        localStorage.removeItem('saved_login_email');
        localStorage.setItem('remember_me', 'false');
      }

      login(response.data.user, response.data.token, rememberMe);
      navigate(response.data.user.role === 'admin' ? '/admin' : '/student');
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'E-mail ou senha inválidos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .we-login-root {
          min-height: 100dvh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background:
            radial-gradient(600px circle at 15% 15%, rgba(20, 184, 166, 0.12), transparent 60%),
            radial-gradient(500px circle at 85% 85%, rgba(14, 165, 233, 0.12), transparent 60%),
            #080c12;
          color: #f8fafc;
          box-sizing: border-box;
        }

        .we-card {
          width: 100%;
          max-width: 400px;
          background: rgba(15, 23, 34, 0.88);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 36px 32px 30px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          box-sizing: border-box;
        }

        .we-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 28px;
        }

        .we-logo-mark {
          width: 52px;
          height: 52px;
          margin-bottom: 14px;
          filter: drop-shadow(0 8px 20px rgba(20, 184, 166, 0.25));
        }

        .we-brand-name {
          font-size: 1.65rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #f8fafc;
          margin: 0;
          line-height: 1.1;
        }

        .we-brand-name span {
          color: #2dd4bf;
        }

        .we-brand-sub {
          margin: 8px 0 0;
          font-size: 0.875rem;
          color: #94a3b8;
        }

        .we-error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #fca5a5;
          font-size: 0.82rem;
          padding: 10px 12px;
          border-radius: 10px;
          margin-bottom: 18px;
          line-height: 1.45;
        }

        .we-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .we-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .we-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #cbd5e1;
        }

        .we-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .we-input {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: #0a0f18;
          color: #f8fafc;
          font-size: 0.92rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
          box-sizing: border-box;
        }

        .we-input.with-toggle {
          padding-right: 42px;
        }

        .we-input::placeholder {
          color: #475569;
        }

        .we-input:focus {
          border-color: #2dd4bf;
          box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.15);
        }

        .we-eye-btn {
          position: absolute;
          right: 10px;
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 4px;
          display: grid;
          place-items: center;
        }

        .we-eye-btn:hover {
          color: #cbd5e1;
        }

        .we-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: -2px;
        }

        .we-remember {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          color: #94a3b8;
          cursor: pointer;
          user-select: none;
        }

        .we-remember input {
          accent-color: #14b8a6;
          width: 15px;
          height: 15px;
          cursor: pointer;
        }

        .we-submit {
          height: 46px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #14b8a6 0%, #0ea5e9 100%);
          color: #041315;
          font-size: 0.94rem;
          font-weight: 700;
          font-family: inherit;
          cursor: pointer;
          margin-top: 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: opacity 0.15s ease, transform 0.12s ease;
        }

        .we-submit:hover:not(:disabled) {
          opacity: 0.94;
          transform: translateY(-1px);
        }

        .we-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .we-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(4, 19, 21, 0.25);
          border-top-color: #041315;
          border-radius: 50%;
          animation: weSpin 0.7s linear infinite;
        }

        @keyframes weSpin {
          to { transform: rotate(360deg); }
        }

        .we-footer {
          margin-top: 22px;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.76rem;
          color: #64748b;
        }

        .we-install-btn {
          background: none;
          border: none;
          color: #2dd4bf;
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
          font-family: inherit;
        }

        .we-install-btn:hover {
          text-decoration: underline;
        }

        @media (max-width: 440px) {
          .we-card {
            padding: 28px 22px 24px;
          }
        }
      `}</style>

      <div className="we-login-root">
        <div className="we-card">
          <div className="we-brand">
            <svg
              className="we-logo-mark"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="we-mark-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0f766e" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
              <rect width="48" height="48" rx="13" fill="url(#we-mark-grad)" />
              <path
                d="M11.5 16L17.2 32.5L24 20.5L30.8 32.5L36.5 16"
                stroke="#ffffff"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <h1 className="we-brand-name">
              Wise<span>English</span>
            </h1>
            <p className="we-brand-sub">Acesse sua conta para continuar seus estudos</p>
          </div>

          {error && <div className="we-error" role="alert">{error}</div>}

          <form className="we-form" onSubmit={handleSubmit}>
            <div className="we-field">
              <label className="we-label" htmlFor="we-email">E-mail ou usuário</label>
              <div className="we-input-wrap">
                <input
                  id="we-email"
                  className="we-input"
                  type="text"
                  name="email"
                  autoComplete="username"
                  placeholder="voce@exemplo.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="we-field">
              <label className="we-label" htmlFor="we-password">Senha</label>
              <div className="we-input-wrap">
                <input
                  id="we-password"
                  className="we-input with-toggle"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Digite sua senha"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="we-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="we-row">
              <label className="we-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Lembrar meu e-mail</span>
              </label>
            </div>

            <button className="we-submit" type="submit" disabled={loading}>
              {loading && <span className="we-spinner" />}
              <span>{loading ? 'Entrando...' : 'Entrar'}</span>
            </button>
          </form>

          <div className="we-footer">
            <span>© 2026 WiseEnglish</span>
            {(deferredPrompt || isIOS || isAndroid) && (
              <button
                type="button"
                className="we-install-btn"
                onClick={() => setInstallModalOpen(true)}
              >
                Instalar App
              </button>
            )}
          </div>
        </div>
      </div>

      <InstallAppModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onPromptInstall={handlePromptInstall}
        isIOS={isIOS}
        isAndroid={isAndroid}
      />
    </>
  );
}
