import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header
      ref={navRef}
      style={{
        backgroundColor: 'rgba(9, 20, 19, 0.88)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}
    >
      <nav
        aria-label="Navigation principale"
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '68px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <Link to="/" aria-label="StreamFlix Accueil" onClick={() => setMenuOpen(false)}>
            <Logo />
          </Link>

          {/* Liens Desktop */}
          <div className="nav-links-desktop">
            <NavLink to="/" end className="nav-link">Accueil</NavLink>
            <NavLink to="/catalogue" className="nav-link">Catalogue</NavLink>
            {user && <NavLink to="/ma-liste" className="nav-link">Ma Liste</NavLink>}
            {user?.role === 'admin' && (
              <NavLink to="/admin" className="nav-link">
                Admin
              </NavLink>
            )}
          </div>
        </div>

        {/* Actions Desktop */}
        <div className="nav-links-desktop">
          {user ? (
            <button type="button" className="btn btn-secondary" onClick={handleLogout} style={{ padding: '0.5rem 1rem', fontSize: '0.86rem' }}>
              Déconnexion
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.15rem', fontSize: '0.86rem' }}>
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
          aria-controls="mobile-menu"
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
          <div
            id="mobile-menu"
            style={{
              display: 'flex',
              flexDirection: 'column',
              position: 'absolute',
              top: '68px',
              left: 0,
              right: 0,
              backgroundColor: 'var(--bg-secondary)',
              padding: '1rem 1.25rem 1.25rem',
              gap: '0.45rem',
              borderBottom: '1px solid var(--border-color)',
              boxShadow: '0 14px 30px rgba(0, 0, 0, 0.55)'
            }}
          >
            <NavLink to="/" end className="nav-link-mobile" onClick={() => setMenuOpen(false)}>
              Accueil
            </NavLink>
            <NavLink to="/catalogue" className="nav-link-mobile" onClick={() => setMenuOpen(false)}>
              Catalogue
            </NavLink>
            {user && (
              <NavLink to="/ma-liste" className="nav-link-mobile" onClick={() => setMenuOpen(false)}>
                Ma Liste
              </NavLink>
            )}
            {user?.role === 'admin' && (
              <NavLink to="/admin" className="nav-link-mobile" onClick={() => setMenuOpen(false)}>
                Admin
              </NavLink>
            )}
            <div style={{ marginTop: '0.5rem' }}>
              {user ? (
                <button type="button" className="btn btn-secondary" onClick={handleLogout} style={{ width: '100%' }}>
                  Déconnexion
                </button>
              ) : (
                <Link to="/login" className="btn btn-primary" onClick={() => setMenuOpen(false)} style={{ width: '100%' }}>
                  Connexion
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
