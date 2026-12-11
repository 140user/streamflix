import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header style={{
      backgroundColor: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <nav className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px'
      }}>
        <Link to="/" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent)' }}>
          StreamFlix
        </Link>

        {/* Bouton menu mobile */}
        <button
          className="btn btn-secondary"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir le menu"
          style={{ display: 'inline-flex', padding: '0.4rem 0.75rem' }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Liens de navigation */}
        <div style={{
          display: menuOpen ? 'flex' : 'none',
          flexDirection: 'column',
          position: 'absolute',
          top: '64px',
          left: 0,
          right: 0,
          backgroundColor: 'var(--bg-secondary)',
          padding: '1rem',
          gap: '0.75rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Accueil</Link>
          <Link to="/catalogue" onClick={() => setMenuOpen(false)}>Catalogue</Link>
          {user && <Link to="/ma-liste" onClick={() => setMenuOpen(false)}>Ma Liste</Link>}
          {user?.role === 'admin' && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} style={{ color: 'var(--accent)' }}>
              Admin
            </Link>
          )}
          {user ? (
            <button className="btn btn-secondary" onClick={handleLogout}>
              Déconnexion ({user.username})
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
              Connexion
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
