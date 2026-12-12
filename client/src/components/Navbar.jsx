import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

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
      backgroundColor: 'rgba(9, 20, 19, 0.86)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <nav className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '68px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <Link to="/" aria-label="StreamFlix Accueil">
            <Logo />
          </Link>

          {/* Liens Desktop */}
          <div className="nav-links-desktop">
            <NavLink to="/" end className="nav-link">Accueil</NavLink>
            <NavLink to="/catalogue" className="nav-link">Catalogue</NavLink>
            {user && <NavLink to="/ma-liste" className="nav-link">Ma Liste</NavLink>}
            {user?.role === 'admin' && (
              <NavLink to="/admin" className="nav-link" style={{ color: 'var(--accent-hover)', fontWeight: 600 }}>
                Admin
              </NavLink>
            )}
          </div>
        </div>

        {/* Actions Desktop */}
        <div className="nav-links-desktop">
          {user ? (
            <button className="btn btn-secondary" onClick={handleLogout} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
              Déconnexion
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}>
              Connexion
            </Link>
          )}
        </div>

        {/* Bouton menu mobile */}
        <button
          type="button"
          className="btn btn-secondary nav-burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          style={{ padding: '0.5rem', minWidth: '44px', minHeight: '44px' }}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Menu Mobile déroulant */}
        {menuOpen && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            position: 'absolute',
            top: '68px',
            left: 0,
            right: 0,
            backgroundColor: 'var(--bg-secondary)',
            padding: '1.25rem',
            gap: '1rem',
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
                Déconnexion
              </button>
            ) : (
              <Link to="/login" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                Connexion
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
