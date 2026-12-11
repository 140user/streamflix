import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function VideoDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch(`/videos/${id}`)
      .then((data) => setVideo(data.video))
      .catch((err) => setError(err.message));
  }, [id]);

  const handlePlay = () => {
    if (user) {
      apiFetch(`/user/history/${id}`, { method: 'POST' }).catch(console.error);
    }
  };

  const handleAddFavorite = async () => {
    try {
      const data = await apiFetch(`/user/favorites/${id}`, { method: 'POST' });
      setMessage(data.message);
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (error) return <main className="container" style={{ padding: '2rem 1rem' }}>{error}</main>;
  if (!video) return <main className="container" style={{ padding: '2rem 1rem' }}>Chargement...</main>;

  return (
    <main className="container" style={{ padding: '2rem 1rem' }}>
      <Link to="/catalogue" style={{ color: 'var(--text-secondary)', display: 'inline-block', marginBottom: '1rem' }}>
        ← Retour au catalogue
      </Link>

      {/* Lecteur Vidéo HTML5 */}
      <div style={{ marginBottom: '1.5rem', backgroundColor: '#000', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
        <video
          controls
          poster={video.poster_url}
          onPlay={handlePlay}
          style={{ width: '100%', maxHeight: '70vh', display: 'block' }}
        >
          <source src={video.video_url} type="video/mp4" />
          Votre navigateur ne supporte pas la lecture vidéo HTML5.
        </video>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <h1>{video.title}</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {video.category_name} • {video.type === 'film' ? 'Film' : 'Série'} • {video.release_year} • {video.duration_minutes} min
          </p>
        </div>

        {user ? (
          <button className="btn btn-secondary" onClick={handleAddFavorite}>
            + Ajouter à Ma Liste
          </button>
        ) : (
          <Link to="/login" className="btn btn-secondary">
            Connectez-vous pour ajouter aux favoris
          </Link>
        )}
      </div>

      {message && <p style={{ marginTop: '1rem', color: 'var(--accent)' }}>{message}</p>}

      <p style={{ marginTop: '1.5rem', maxWidth: '800px', lineHeight: 1.7 }}>
        {video.description}
      </p>
    </main>
  );
}
