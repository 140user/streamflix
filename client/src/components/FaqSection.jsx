import { useState } from 'react';

const FAQ_ITEMS = [
  {
    q: 'Comment fonctionne StreamFlix ?',
    a: 'Créez un compte gratuitement, parcourez notre catalogue par catégorie et lancez vos films ou séries directement depuis votre navigateur ou smartphone.'
  },
  {
    q: 'Puis-je enregistrer des films pour plus tard ?',
    a: 'Oui ! Connectez-vous et cliquez sur "Ajouter à Ma Liste" sur la fiche d’un film ou d’une série pour le retrouver dans votre espace Ma Liste.'
  },
  {
    q: 'Sur quels appareils puis-je regarder StreamFlix ?',
    a: 'L’interface est conçue en mobile-first : elle s’adapte automatiquement aux smartphones, tablettes et ordinateurs.'
  },
  {
    q: 'Mes données personnelles sont-elles sécurisées ?',
    a: 'Vos mots de passe sont hachés côté serveur et les échanges sont protégés par des requêtes préparées et des jetons JWT.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="container" style={{ marginTop: '3.5rem', marginBottom: '2.5rem' }}>
      <h2 style={{ marginBottom: '1.25rem', fontSize: '1.45rem' }}>Questions fréquentes</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '820px' }}>
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: `1px solid ${isOpen ? 'var(--accent)' : 'var(--border-color)'}`,
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                transition: 'border-color 0.2s ease'
              }}
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                style={{
                  width: '100%',
                  minHeight: '52px',
                  textAlign: 'left',
                  padding: '1rem 1.25rem',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.98rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  cursor: 'pointer'
                }}
              >
                <span>{item.q}</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--accent-hover)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease'
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {isOpen && (
                <div style={{
                  padding: '0 1.25rem 1.15rem',
                  color: 'var(--text-secondary)',
                  fontSize: '0.93rem',
                  lineHeight: 1.65,
                  maxWidth: '70ch'
                }}>
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
