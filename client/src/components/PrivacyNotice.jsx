import { useState, useEffect } from 'react';

export default function PrivacyNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('streamflix_cookie_consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    localStorage.setItem('streamflix_cookie_consent', choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div role="dialog" aria-label="Gestion des cookies" style={{
      position: 'fixed',
      bottom: '1.25rem',
      left: '1.25rem',
      right: '1.25rem',
      maxWidth: '520px',
      backgroundColor: 'var(--bg-elevated)',
      border: '1px solid var(--accent)',
      borderRadius: 'var(--radius)',
      padding: '1.25rem',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
      zIndex: 100
    }}>
      <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Respect de votre vie privée</h4>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.5 }}>
        StreamFlix utilise des cookies essentiels pour mémoriser votre session et vos préférences de lecture.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" onClick={() => handleChoice('accepted')} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
          Accepter
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => handleChoice('refused')} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
          Refuser
        </button>
      </div>
    </div>
  );
}
