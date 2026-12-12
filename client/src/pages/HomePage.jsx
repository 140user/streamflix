import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import VideoCard from '../components/VideoCard';
import FaqSection from '../components/FaqSection';

export default function HomePage() {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch('/videos'),
      apiFetch('/videos/categories')
    ])
      .then(([vidData, catData]) => {
        setVideos(vidData.videos);
        setCategories(catData.categories);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const featured = videos[0];
  const displayedVideos = activeCategory
    ? videos.filter((v) => v.category_slug === activeCategory || String(v.category_id) === activeCategory)
    : videos;

  if (loading) return <main className="container" style={{ padding: '3rem 1.25rem' }}>Chargement du catalogue...</main>;

  return (
    <main>
      {featured && (
        <section style={{
          position: 'relative',
          minHeight: '66vh',
          display: 'flex',
          alignItems: 'flex-end',
          backgroundImage: `linear-gradient(to top, var(--bg-primary) 6%, rgba(9,20,19,0.72) 50%, rgba(9,20,19,0.28) 100%), linear-gradient(to right, rgba(9,20,19,0.94) 22%, transparent 82%), url(${featured.poster_url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '4rem 0 3.5rem',
          marginBottom: '2.5rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <span style={{
                display: 'inline-block',
                backgroundColor: 'rgba(27, 153, 139, 0.2)',
                color: 'var(--accent-hover)',
                border: '1px solid rgba(27, 153, 139, 0.45)',
                padding: '0.28rem 0.75rem',
                borderRadius: '999px',
                fontWeight: 600,
                fontSize: '0.8rem'
              }}>
                À la une · {featured.category_name}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {featured.release_year} · {featured.duration_minutes} min
              </span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)', fontWeight: 800, lineHeight: 1.08, marginBottom: '0.85rem', maxWidth: '720px' }}>
              {featured.title}
            </h1>
            <p style={{ maxWidth: '560px', color: 'var(--text-secondary)', marginBottom: '1.75rem', fontSize: '1.02rem', lineHeight: 1.6 }}>
              {featured.description}
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to={`/video/${featured.id}`} className="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>Regarder maintenant</span>
              </Link>
              <Link to="/catalogue" className="btn btn-secondary">
                Explorer le catalogue
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="container" style={{ paddingBottom: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 700 }}>Nouveautés sur StreamFlix</h2>
          <Link to="/catalogue" style={{ color: 'var(--accent-hover)', fontSize: '0.9rem', fontWeight: 600 }}>
            Tout voir
          </Link>
        </div>

        {categories.length > 0 && (
          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <button
              type="button"
              className={`filter-pill ${activeCategory === '' ? 'active' : ''}`}
              onClick={() => setActiveCategory('')}
            >
              Tous
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${activeCategory === cat.slug ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.slug)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {displayedVideos.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', padding: '2rem 0' }}>
            Aucune vidéo dans cette catégorie pour le moment.
          </p>
        ) : (
          <div className="video-grid">
            {displayedVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </section>

      <FaqSection />
    </main>
  );
}
