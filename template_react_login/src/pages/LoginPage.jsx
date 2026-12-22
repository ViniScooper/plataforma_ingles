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
      const isStaff = response.data.user.role === 'admin' || response.data.user.role === 'teacher';
      navigate(isStaff ? '/admin' : '/student');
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
            radial-gradient(640px circle at 12% 14%, rgba(79, 70, 229, 0.10), transparent 60%),
            radial-gradient(540px circle at 88% 86%, rgba(245, 158, 11, 0.10), transparent 60%),
            #F8FAFC;
          color: #0F172A;
          box-sizing: border-box;
        }

        .we-card {
          width: 100%;
          max-width: 410px;
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-radius: 22px;
          padding: 36px 32px 28px;
          box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
          box-sizing: border-box;
        }

        .we-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 26px;
        }

        .we-logo-mark {
          width: 54px;
          height: 54px;
          margin-bottom: 14px;
          filter: drop-shadow(0 10px 22px rgba(79, 70, 229, 0.28));
        }

        .we-brand-name {
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
          font-size: 1.7rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #0F172A;
          margin: 0;
          line-height: 1.1;
        }

        .we-brand-name span {
          color: #4F46E5;
        }

        .we-badge {
          display: inline-flex;
          align-items: center;
          margin-top: 10px;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(79, 70, 229, 0.08);
          border: 1px solid rgba(79, 70, 229, 0.16);
          color: #4F46E5;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .we-brand-sub {
          margin: 8px 0 0;
          font-size: 0.875rem;
          color: #475569;
        }

        .we-error {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.28);
          color: #b91c1c;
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
          color: #334155;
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
          border-radius: 11px;
          border: 1px solid rgba(15, 23, 42, 0.14);
          background: #F8FAFC;
          color: #0F172A;
          font-size: 0.92rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
          box-sizing: border-box;
        }

        .we-input.with-toggle {
          padding-right: 42px;
        }

        .we-input::placeholder {
          color: #94a3b8;
        }

        .we-input:focus {
          background: #ffffff;
          border-color: #4F46E5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.16);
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
          color: #334155;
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
          color: #475569;
          cursor: pointer;
          user-select: none;
        }

        .we-remember input {
          accent-color: #4F46E5;
          width: 15px;
          height: 15px;
          cursor: pointer;
        }

        .we-submit {
          height: 46px;
          border: none;
          border-radius: 11px;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          color: #ffffff;
          font-size: 0.94rem;
          font-weight: 700;
          font-family: inherit;
          cursor: pointer;
          margin-top: 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 10px 24px rgba(79, 70, 229, 0.28);
          transition: opacity 0.15s ease, transform 0.14s ease, box-shadow 0.14s ease;
        }

        .we-submit:hover:not(:disabled) {
          opacity: 0.96;
          transform: translateY(-1px);
          box-shadow: 0 14px 28px rgba(79, 70, 229, 0.34);
        }

        .we-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .we-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: weSpin 0.7s linear infinite;
        }

        @keyframes weSpin {
          to { transform: rotate(360deg); }
        }

        .we-footer {
          margin-top: 22px;
          padding-top: 16px;
          border-top: 1px solid rgba(15, 23, 42, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.76rem;
          color: #64748b;
        }

        .we-install-btn {
          background: none;
          border: none;
          color: #4F46E5;
          font-size: 0.76rem;
          font-weight: 700;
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
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#7C3AED" />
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
              <circle cx="37.5" cy="11.5" r="3" fill="#FBBF24" />
            </svg>

            <h1 className="we-brand-name">
              Wise<span>English</span>
            </h1>
            <span className="we-badge">CEFR A1 → C2 • Plataforma de Inglês</span>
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
            <button
              type="button"
              className="we-install-btn"
              onClick={() => navigate('/')}
            >
              ← Voltar para o início
            </button>
            {(deferredPrompt || isIOS || isAndroid) ? (
              <button
                type="button"
                className="we-install-btn"
                onClick={() => setInstallModalOpen(true)}
              >
                Instalar App
              </button>
            ) : (
              <span>© 2026 WiseEnglish</span>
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
