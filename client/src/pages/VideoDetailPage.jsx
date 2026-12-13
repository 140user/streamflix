import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';
import VideoCard from '../components/VideoCard';
import SeoHead from '../components/SeoHead';

export default function VideoDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [related, setRelated] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [togglingFav, setTogglingFav] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const hasLoggedPlay = useRef(false);

  const backLink = location.state?.from || '/catalogue';

  useEffect(() => {
    hasLoggedPlay.current = false;
    setMessage('');
    setError('');
    setVideo(null);

    apiFetch(`/videos/${id}`)
      .then((data) => {
        setVideo(data.video);
        if (data.video?.category_slug) {
          apiFetch(`/videos?category=${data.video.category_slug}`)
            .then((catData) => {
              setRelated(catData.videos.filter((v) => v.id !== data.video.id).slice(0, 4));
            })
            .catch(console.error);
        }
      })
      .catch((err) => setError(err.message));

    if (user) {
      apiFetch('/user/favorites')
        .then((favData) => {
          const found = favData.favorites.some((f) => String(f.id) === String(id));
          setIsFavorite(found);
        })
        .catch(console.error);
    } else {
      setIsFavorite(false);
    }
  }, [id, user]);

  const handlePlay = () => {
    if (user && !hasLoggedPlay.current) {
      hasLoggedPlay.current = true;
      apiFetch(`/user/history/${id}`, { method: 'POST' }).catch(console.error);
    }
  };

  const handleToggleFavorite = async () => {
    if (togglingFav) return;
    setTogglingFav(true);
    try {
      if (isFavorite) {
        const data = await apiFetch(`/user/favorites/${id}`, { method: 'DELETE' });
        setIsFavorite(false);
        setMessage(data.message);
      } else {
        const data = await apiFetch(`/user/favorites/${id}`, { method: 'POST' });
        setIsFavorite(true);
        setMessage(data.message);
      }
    } catch (err) {
      setMessage(err.message);
    } finally {
      setTogglingFav(false);
    }
  };

  if (error) {
    return (
      <main id="main-content" className="container" style={{ padding: '2.5rem 1.25rem' }}>
        <SeoHead title="Vidéo introuvable" noindex />
        <div role="alert" className="status-banner" style={{ marginBottom: '1rem' }}>{error}</div>
        <Link to="/catalogue" className="btn btn-secondary">Retour au catalogue</Link>
      </main>
    );
  }

  if (!video) {
    return (
      <main id="main-content" className="container" style={{ padding: '2rem 1.25rem' }} aria-busy="true">
        <div className="skeleton-box" style={{ height: '22px', width: '240px', marginBottom: '1.25rem' }} />
        <div className="skeleton-box" style={{ width: '100%', aspectRatio: '16 / 9', maxHeight: '72vh', borderRadius: 'var(--radius)', marginBottom: '1.75rem' }} />
        <div className="skeleton-box" style={{ width: '100%', height: '180px', borderRadius: 'var(--radius)' }} />
      </main>
    );
  }

  const videoJsonLd = {
    '@context': 'https://schema.org',
    '@type': video.type === 'serie' ? 'TVSeries' : 'Movie',
    name: video.title,
    description: video.description,
    genre: video.category_name,
    dateCreated: String(video.release_year),
    duration: `PT${video.duration_minutes}M`,
    image: video.poster_url,
    inLanguage: 'fr-FR'
  };

  return (
    <main id="main-content" className="container" style={{ padding: '2rem 1.25rem' }}>
      <SeoHead
        title={`${video.title} (${video.release_year}) — ${video.type === 'film' ? 'Film' : 'Série'} ${video.category_name}`}
        description={video.description}
        canonicalPath={`/video/${video.id}`}
        image={video.poster_url}
        type="video.movie"
        jsonLd={videoJsonLd}
      />

      {/* Fil d'Ariane sémantique SEO (Breadcrumbs) */}
      <nav aria-label="Fil d'Ariane">
        <ol className="breadcrumbs">
          <li><Link to="/">Accueil</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to={backLink}>Catalogue</Link></li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={`/catalogue?category=${encodeURIComponent(video.category_slug)}`}>
              {video.category_name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
            {video.title}
          </li>
        </ol>
      </nav>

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
          key={video.video_url}
          controls
          preload="metadata"
          poster={video.poster_url || '/poster-fallback.svg'}
          onPlay={handlePlay}
          style={{ width: '100%', maxHeight: '72vh', display: 'block' }}
        >
          <source src={video.video_url} type="video/mp4" />
          Votre navigateur ne supporte pas la lecture vidéo HTML5.
        </video>
      </div>

      {/* Fiche détaillée */}
      <article style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius)',
        padding: '1.75rem'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', marginBottom: '0.65rem' }}>{video.title}</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <Link
                to={`/catalogue?category=${encodeURIComponent(video.category_slug)}`}
                className="meta-chip"
                style={{ color: 'var(--accent-bright)', borderColor: 'rgba(44, 224, 204, 0.42)' }}
              >
                {video.category_name}
              </Link>
              <span className="meta-chip">{video.type === 'film' ? 'Film' : 'Série'}</span>
              <span className="meta-chip">{video.release_year}</span>
              <span className="meta-chip">{video.duration_minutes} min</span>
            </div>
          </div>

          {user ? (
            <button
              type="button"
              disabled={togglingFav}
              aria-pressed={isFavorite}
              className={isFavorite ? 'btn btn-primary' : 'btn btn-secondary'}
              onClick={handleToggleFavorite}
            >
              {isFavorite ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              )}
              <span>
                {togglingFav ? 'Mise à jour...' : isFavorite ? 'Dans Ma Liste' : 'Ajouter à Ma Liste'}
              </span>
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

        <h2 style={{ fontSize: '1.05rem', marginBottom: '0.45rem', color: 'var(--text-secondary)' }}>Synopsis</h2>
        <p style={{ maxWidth: '70ch', lineHeight: 1.75, color: 'var(--text-primary)', fontSize: '0.98rem' }}>
          {video.description}
        </p>
      </article>

      {/* Recommandations de la même catégorie (Maillage interne SEO) */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" style={{ marginTop: '3rem' }}>
          <h2 id="related-heading" style={{ fontSize: '1.35rem', marginBottom: '1.15rem' }}>
            Titres similaires en {video.category_name}
          </h2>
          <div className="video-grid">
            {related.map((item) => (
              <VideoCard key={item.id} video={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
