import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function VideoDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [message, setMessage] = useState('');
  const [added, setAdded] = useState(false);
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
      setAdded(true);
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (error) return <main className="container" style={{ padding: '2.5rem 1.25rem' }}><div className="status-banner">{error}</div></main>;
  if (!video) return <main className="container" style={{ padding: '2.5rem 1.25rem' }}>Chargement de la vidéo...</main>;

  return (
    <main className="container" style={{ padding: '2rem 1.25rem' }}>
      <Link
        to="/catalogue"
        style={{
          color: 'var(--text-secondary)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          marginBottom: '1.25rem',
          fontSize: '0.92rem',
          fontWeight: 500
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        <span>Retour au catalogue</span>
      </Link>

      {/* Lecteur Vidéo HTML5 avec cadre cinéma */}
      <div style={{
        marginBottom: '1.75rem',
        backgroundColor: '#000',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.65)'
      }}>
        <video
          controls
          poster={video.poster_url}
          onPlay={handlePlay}
          style={{ width: '100%', maxHeight: '72vh', display: 'block' }}
        >
          <source src={video.video_url} type="video/mp4" />
          Votre navigateur ne supporte pas la lecture vidéo HTML5.
        </video>
      </div>

      {/* Fiche détaillée */}
      <div style={{
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius)',
        padding: '1.75rem'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', marginBottom: '0.65rem' }}>{video.title}</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="meta-chip" style={{ color: 'var(--accent-hover)', borderColor: 'rgba(27, 153, 139, 0.4)' }}>
                {video.category_name}
              </span>
              <span className="meta-chip">{video.type === 'film' ? 'Film' : 'Série'}</span>
              <span className="meta-chip">{video.release_year}</span>
              <span className="meta-chip">{video.duration_minutes} min</span>
            </div>
          </div>

          {user ? (
            <button
              type="button"
              className={added ? 'btn btn-primary' : 'btn btn-secondary'}
              onClick={handleAddFavorite}
            >
              {added ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              )}
              <span>{added ? 'Dans Ma Liste' : 'Ajouter à Ma Liste'}</span>
            </button>
          ) : (
            <Link to="/login" className="btn btn-secondary">
              Se connecter pour sauvegarder
            </Link>
          )}
        </div>

        {message && (
          <div role="status" className="status-banner" style={{ marginBottom: '1.25rem' }}>
            {message}
          </div>
        )}

        <p style={{ maxWidth: '70ch', lineHeight: 1.75, color: 'var(--text-primary)', fontSize: '0.98rem' }}>
          {video.description}
        </p>
      </div>
    </main>
  );
}
