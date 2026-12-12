import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import VideoCard from '../components/VideoCard';

export default function MyListPage() {
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);

  const loadData = () => {
    apiFetch('/user/favorites').then((d) => setFavorites(d.favorites)).catch(console.error);
    apiFetch('/user/history').then((d) => setHistory(d.history)).catch(console.error);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRemoveFavorite = async (videoId) => {
    await apiFetch(`/user/favorites/${videoId}`, { method: 'DELETE' });
    loadData();
  };

  return (
    <main className="container" style={{ padding: '2.25rem 1.25rem' }}>
      <section style={{ marginBottom: '3.5rem' }}>
        <h1 style={{ marginBottom: '1.25rem' }}>Ma Liste</h1>
        {favorites.length === 0 ? (
          <div className="empty-state">
            <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>Votre liste est encore vide.</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Enregistrez vos films et séries préférés pour les retrouver en un clic.
            </p>
            <Link to="/catalogue" className="btn btn-primary">
              Explorer le catalogue
            </Link>
          </div>
        ) : (
          <div className="video-grid">
            {favorites.map((video) => (
              <div key={video.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <VideoCard video={video} />
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '0.45rem 0.75rem', fontSize: '0.85rem', minHeight: '40px' }}
                  onClick={() => handleRemoveFavorite(video.id)}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span>Retirer de ma liste</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 style={{ marginBottom: '1.25rem', fontSize: '1.45rem' }}>Historique de visionnage</h2>
        {history.length === 0 ? (
          <div className="empty-state">
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Les vidéos que vous lancez apparaîtront automatiquement ici.
            </p>
          </div>
        ) : (
          <div className="video-grid">
            {history.map((video, index) => (
              <VideoCard key={`${video.id}-${index}`} video={video} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
