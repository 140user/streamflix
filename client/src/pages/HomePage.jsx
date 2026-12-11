import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import VideoCard from '../components/VideoCard';

export default function HomePage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/videos')
      .then((data) => setVideos(data.videos))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const featured = videos[0];

  if (loading) return <main className="container" style={{ padding: '2rem 1rem' }}>Chargement...</main>;

  return (
    <main>
      {featured && (
        <section style={{
          backgroundImage: `linear-gradient(to top, var(--bg-primary), rgba(15,16,20,0.4)), url(${featured.poster_url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '4rem 1rem',
          marginBottom: '2rem'
        }}>
          <div className="container">
            <span style={{ color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.85rem' }}>
              À la une • {featured.category_name}
            </span>
            <h1 style={{ fontSize: '2.2rem', margin: '0.5rem 0' }}>{featured.title}</h1>
            <p style={{ maxWidth: '600px', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              {featured.description}
            </p>
            <Link to={`/video/${featured.id}`} className="btn btn-primary">
              ▶ Regarder maintenant
            </Link>
          </div>
        </section>
      )}

      <section className="container" style={{ paddingBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Nouveautés sur StreamFlix</h2>
        <div className="video-grid">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </main>
  );
}
