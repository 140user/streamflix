import { Link } from 'react-router-dom';

export default function VideoCard({ video }) {
  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/poster-fallback.svg';
  };

  return (
    <Link to={`/video/${video.id}`} className="video-card">
      <div className="video-card-thumb">
        <img
          src={video.poster_url}
          alt={`Affiche de ${video.title}`}
          loading="lazy"
          onError={handleImgError}
        />
        <div className="video-card-play" aria-hidden="true">
          <span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          </span>
        </div>
        <span className="video-badge">{video.type === 'film' ? 'Film' : 'Série'}</span>
      </div>
      <div style={{ padding: '0.95rem 1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.35rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {video.title}
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          {video.category_name} · {video.release_year} · {video.duration_minutes} min
        </p>
      </div>
    </Link>
  );
}
