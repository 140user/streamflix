import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SeoHead from '../components/SeoHead';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const justRegistered = Boolean(location.state?.registered);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content" className="container" style={{ maxWidth: '440px', padding: '3.25rem 1.25rem' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'var(--bg-secondary)',
          padding: '2.25rem',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-card)'
        }}
      >
        <h1 style={{ marginBottom: '0.4rem', fontSize: '1.75rem' }}>Connexion</h1>
        <SeoHead title="Connexion" description="Connectez-vous à votre espace StreamFlix." canonicalPath="/login" noindex />
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Accédez à votre liste et reprenez vos lectures.
        </p>

        {justRegistered && !error && (
          <div role="status" className="status-banner" style={{ marginBottom: '1.25rem' }}>
            Compte créé avec succès ! Connectez-vous pour commencer.
          </div>
        )}

        {error && (
          <div role="alert" className="status-banner" style={{ marginBottom: '1.25rem' }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: '1.1rem' }}>
          <label htmlFor="email" className="form-label">Adresse e-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="password" className="form-label">Mot de passe</label>
          <div style={{ position: 'relative' }}>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingRight: '5.5rem' }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-pressed={showPassword}
              style={{
                position: 'absolute',
                right: '0.6rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--accent-bright)',
                cursor: 'pointer',
                fontSize: '0.82rem',
                fontWeight: 600,
                padding: '0.35rem 0.5rem'
              }}
            >
              {showPassword ? 'Masquer' : 'Afficher'}
            </button>
          </div>
        </div>

        <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: '100%' }}>
          {submitting ? 'Connexion en cours...' : 'Se connecter'}
        </button>

        <p style={{ marginTop: '1.25rem', fontSize: '0.9rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Pas encore de compte ?{' '}
          <Link to="/register" style={{ color: 'var(--accent-bright)', fontWeight: 600 }}>
            Créer un compte
          </Link>
        </p>
      </form>
    </main>
  );
}

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);
    try {
      await register(username, email, password);
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content" className="container" style={{ maxWidth: '440px', padding: '3.25rem 1.25rem' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'var(--bg-secondary)',
          padding: '2.25rem',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-card)'
        }}
      >
        <h1 style={{ marginBottom: '0.4rem', fontSize: '1.75rem' }}>Inscription</h1>
        <SeoHead title="Inscription" description="Créez votre compte gratuit sur StreamFlix." canonicalPath="/register" noindex />
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Créez votre espace StreamFlix en quelques secondes.
        </p>

        {error && (
          <div role="alert" className="status-banner" style={{ marginBottom: '1.25rem' }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: '1.1rem' }}>
          <label htmlFor="username" className="form-label">Pseudo</label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            required
            className="input-field"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: '1.1rem' }}>
          <label htmlFor="reg-email" className="form-label">Adresse e-mail</label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            required
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="reg-password" className="form-label">Mot de passe (6 caractères minimum)</label>
          <div style={{ position: 'relative' }}>
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              minLength={6}
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingRight: '5.5rem' }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-pressed={showPassword}
              style={{
                position: 'absolute',
                right: '0.6rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--accent-bright)',
                cursor: 'pointer',
                fontSize: '0.82rem',
                fontWeight: 600,
                padding: '0.35rem 0.5rem'
              }}
            >
              {showPassword ? 'Masquer' : 'Afficher'}
            </button>
          </div>
        </div>

        <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: '100%' }}>
          {submitting ? 'Création en cours...' : 'Créer mon compte'}
        </button>

        <p style={{ marginTop: '1.25rem', fontSize: '0.9rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Déjà un compte ?{' '}
          <Link to="/login" style={{ color: 'var(--accent-bright)', fontWeight: 600 }}>
            Se connecter
          </Link>
        </p>
      </form>
    </main>
  );
}
