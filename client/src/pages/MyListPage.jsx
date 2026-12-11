import { useEffect, useState } from 'react';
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
    <main className="container" style={{ padding: '2rem 1rem' }}>
      <section style={{ marginBottom: '3rem' }}>
        <h1 style={{ marginBottom: '1rem' }}>Ma Liste (Favoris)</h1>
        {favorites.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>Vous n'avez aucun favori pour le moment.</p>
        ) : (
          <div className="video-grid">
            {favorites.map((video) => (
              <div key={video.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <VideoCard video={video} />
                <button
                  className="btn btn-secondary"
                  style={{ padding: '0.4rem', fontSize: '0.85rem' }}
                  onClick={() => handleRemoveFavorite(video.id)}
                >
                  Retirer
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem' }}>Historique de visionnage</h2>
        {history.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>Aucune vidéo visionnée récemment.</p>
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
