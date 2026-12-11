import { Link } from 'react-router-dom';

export default function VideoCard({ video }) {
  return (
    <Link
      to={`/video/${video.id}`}
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s'
      }}
    >
      <img
        src={video.poster_url}
        alt={`Affiche de ${video.title}`}
        style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }}
      />
      <div style={{ padding: '0.75rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{video.title}</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {video.category_name} • {video.release_year} • {video.duration_minutes} min
        </p>
      </div>
    </Link>
  );
}
