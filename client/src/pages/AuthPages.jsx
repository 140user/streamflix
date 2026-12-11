import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  marginBottom: '1rem'
};

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container" style={{ maxWidth: '420px', padding: '3rem 1rem' }}>
      <form onSubmit={handleSubmit} style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius)' }}>
        <h1 style={{ marginBottom: '1.5rem' }}>Connexion</h1>
        {error && <p style={{ color: 'var(--accent)', marginBottom: '1rem' }}>{error}</p>}

        <label htmlFor="email">Email</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />

        <label htmlFor="password">Mot de passe</label>
        <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Se connecter</button>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Pas encore de compte ? <Link to="/register" style={{ color: 'var(--accent)' }}>S'inscrire</Link>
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
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(username, email, password);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container" style={{ maxWidth: '420px', padding: '3rem 1rem' }}>
      <form onSubmit={handleSubmit} style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius)' }}>
        <h1 style={{ marginBottom: '1.5rem' }}>Inscription</h1>
        {error && <p style={{ color: 'var(--accent)', marginBottom: '1rem' }}>{error}</p>}

        <label htmlFor="username">Pseudo</label>
        <input id="username" type="text" required value={username} onChange={(e) => setUsername(e.target.value)} style={inputStyle} />

        <label htmlFor="reg-email">Email</label>
        <input id="reg-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />

        <label htmlFor="reg-password">Mot de passe (6 car. min)</label>
        <input id="reg-password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Créer mon compte</button>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Déjà un compte ? <Link to="/login" style={{ color: 'var(--accent)' }}>Se connecter</Link>
        </p>
      </form>
    </main>
  );
}
