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
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Votre plateforme de streaming de films et séries en haute définition, accessible sur web et mobile.
          </p>
        </div>

        <div>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>Navigation</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/catalogue">Catalogue</Link></li>
            <li><Link to="/ma-liste">Ma Liste</Link></li>
          </ul>
        </div>

        <div id="contact-footer">
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>Fiche de Contact</h4>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <p><strong>Email :</strong> contact@streamflix-demo.fr</p>
            <p><strong>Téléphone :</strong> 01 23 45 67 89</p>
            <p><strong>Adresse :</strong> 42 Avenue du Cinéma, 75000 Paris</p>
            <p><strong>Horaires :</strong> Lun - Ven, 9h00 - 18h00</p>
          </div>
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
