import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      marginTop: '4rem',
      padding: '3rem 0 2rem'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        <div>
          <div style={{ marginBottom: '0.75rem' }}>
            <Logo size="sm" />
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '38ch' }}>
            StreamFlix est votre plateforme de streaming de films et séries en haute définition, accessible instantanément sur web et mobile.
          </p>
        </div>

        <nav aria-label="Navigation pied de page">
          <h2 style={{ marginBottom: '0.75rem', fontSize: '1.02rem' }}>Explorer</h2>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/catalogue">Catalogue complet</Link></li>
            <li><Link to="/catalogue?type=film">Films en streaming</Link></li>
            <li><Link to="/catalogue?type=serie">Séries en streaming</Link></li>
            <li><Link to="/ma-liste">Ma Liste</Link></li>
          </ul>
        </nav>

        <div id="contact-footer">
          <h2 style={{ marginBottom: '0.75rem', fontSize: '1.02rem' }}>Fiche de Contact</h2>
          <address style={{ fontStyle: 'normal', fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <p><strong>Email :</strong> <a href="mailto:contact@streamflix-demo.fr">contact@streamflix-demo.fr</a></p>
            <p><strong>Téléphone :</strong> <a href="tel:+33123456789">01 23 45 67 89</a></p>
            <p><strong>Adresse :</strong> 42 Avenue du Cinéma, 75000 Paris</p>
            <p><strong>Horaires :</strong> Lun - Ven, 9h00 - 18h00</p>
          </address>
        </div>
      </div>

      <div className="container" style={{
        borderTop: '1px solid var(--border-color)',
        paddingTop: '1.25rem',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        fontSize: '0.85rem'
      }}>
        © {new Date().getFullYear()} StreamFlix — Projet DWWM. Tous droits réservés.
      </div>
    </footer>
  );
}
