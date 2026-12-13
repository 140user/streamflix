import { Link, useLocation } from 'react-router-dom';

export default function VideoCard({ video }) {
  const location = useLocation();

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/poster-fallback.svg';
  };

  return (
    <article className="video-card-article">
      <Link
        to={`/video/${video.id}`}
        state={{ from: `${location.pathname}${location.search}` }}
        className="video-card"
      >
        <div className="video-card-thumb">
          <img
            src={video.poster_url}
            alt={`Affiche de ${video.title} (${video.category_name}, ${video.release_year})`}
            width="640"
            height="360"
            loading="lazy"
            decoding="async"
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
          <span className="video-duration-pill">{video.duration_minutes} min</span>
        </div>

        <div style={{ padding: '0.95rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', flexGrow: 1 }}>
          <h3
            title={video.title}
            style={{
              fontSize: '1.02rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {video.title}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--accent-bright)', fontWeight: 500 }}>{video.category_name}</span>
            <span style={{ color: 'var(--text-secondary)' }}>{video.release_year}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
