import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import VideoCard from '../components/VideoCard';
import { HeroSkeleton, VideoGridSkeleton } from '../components/VideoSkeleton';
import FaqSection from '../components/FaqSection';
import SeoHead from '../components/SeoHead';

const HOME_FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Comment fonctionne StreamFlix ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Créez un compte gratuitement, parcourez notre catalogue par catégorie et lancez vos films ou séries directement depuis votre navigateur ou smartphone.'
      }
    },
    {
      '@type': 'Question',
      name: 'Puis-je enregistrer des films pour plus tard ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Oui ! Connectez-vous et cliquez sur Ajouter à Ma Liste sur la fiche d’un film ou d’une série pour le retrouver dans votre espace Ma Liste.'
      }
    },
    {
      '@type': 'Question',
      name: 'Sur quels appareils puis-je regarder StreamFlix ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'L’interface est conçue en mobile-first : elle s’adapte automatiquement aux smartphones, tablettes et ordinateurs.'
      }
    }
  ]
};

export default function HomePage() {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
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

  const spotlights = videos.slice(0, 4);
  const featured = spotlights[spotlightIndex] || videos[0];

  const displayedVideos = activeCategory
    ? videos.filter((v) => v.category_slug === activeCategory || String(v.category_id) === activeCategory)
    : videos;

  const seriesHighlights = videos.filter((v) => v.type === 'serie').slice(0, 4);
  const catalogueUrl = activeCategory ? `/catalogue?category=${encodeURIComponent(activeCategory)}` : '/catalogue';

  if (loading) {
    return (
      <main id="main-content">
        <SeoHead
          title="Films & Séries en Streaming HD"
          description="StreamFlix : regardez vos films et séries préférés en streaming HD sur web et mobile. Découvrez nos sélections Action, Science-Fiction, Thriller, Drame et Horreur."
          canonicalPath="/"
          jsonLd={HOME_FAQ_JSONLD}
        />
        <HeroSkeleton />
        <section className="container" style={{ paddingBottom: '2.5rem' }}>
          <VideoGridSkeleton count={8} />
        </section>
      </main>
    );
  }

  return (
    <main id="main-content">
      <SeoHead
        title="Films & Séries en Streaming HD"
        description="StreamFlix : regardez vos films et séries préférés en streaming HD sur web et mobile. Découvrez nos sélections Action, Science-Fiction, Thriller, Drame et Horreur."
        canonicalPath="/"
        jsonLd={HOME_FAQ_JSONLD}
      />

      {featured && (
        <section
          aria-label="Sélection à la une"
          className="hero-spotlight"
          style={{
            backgroundImage: `linear-gradient(to top, var(--bg-primary) 5%, rgba(9,20,19,0.74) 52%, rgba(9,20,19,0.3) 100%), linear-gradient(to right, rgba(9,20,19,0.95) 24%, rgba(9,20,19,0.4) 72%, transparent 100%), url(${featured.poster_url})`
          }}
        >
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.95rem' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: 'rgba(27, 153, 139, 0.22)',
                color: 'var(--accent-bright)',
                border: '1px solid rgba(44, 224, 204, 0.45)',
                padding: '0.28rem 0.8rem',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '0.8rem'
              }}>
                À la une · {featured.category_name}
              </span>
              <span className="meta-chip" style={{ backgroundColor: 'rgba(9, 20, 19, 0.72)' }}>
                {featured.type === 'film' ? 'Film HD' : 'Série HD'}
              </span>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {featured.release_year} · {featured.duration_minutes} min
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.07, marginBottom: '0.9rem', maxWidth: '720px' }}>
              {featured.title}
            </h1>

            <p style={{ maxWidth: '580px', color: 'var(--text-secondary)', marginBottom: '1.75rem', fontSize: '1.02rem', lineHeight: 1.65 }}>
              {featured.description}
            </p>

            <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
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

            {/* Sélecteur Spotlight interactif (Top 4) */}
            {spotlights.length > 1 && (
              <div className="hero-selector" role="group" aria-label="Choisir le titre mis en avant">
                {spotlights.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={spotlightIndex === idx}
                    className={`hero-thumb-btn ${spotlightIndex === idx ? 'active' : ''}`}
                    onClick={() => setSpotlightIndex(idx)}
                  >
                    <img
                      src={item.poster_url}
                      alt=""
                      aria-hidden="true"
                      width="52"
                      height="32"
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/poster-fallback.svg'; }}
                      style={{ width: '52px', height: '32px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ display: 'block', fontSize: '0.82rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.title}
                      </strong>
                      <span style={{ fontSize: '0.73rem', color: 'var(--accent-bright)' }}>
                        {item.category_name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bandeau d'atouts VOD (Design & richesse sémantique SEO) */}
      <section className="container" aria-label="Les avantages StreamFlix">
        <div className="features-strip">
          <div className="feature-card">
            <div className="feature-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <div>
              <h2 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Streaming HD multi-écrans</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Interface mobile-first fluide sur ordinateur, tablette et smartphone.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div>
              <h2 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>7 genres incontournables</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Action, Science-Fiction, Thriller, Drame, Horreur, Comédie et Documentaire.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div>
              <h2 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Ma Liste &amp; Historique</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Sauvegardez vos favoris en un clic et retrouvez vos visionnages récents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue filtrable sur l'accueil */}
      <section className="container" aria-labelledby="home-catalog-heading" style={{ paddingBottom: '2.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 id="home-catalog-heading" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            Catalogue à l'affiche
          </h2>
          <Link to={catalogueUrl} style={{ color: 'var(--accent-bright)', fontSize: '0.92rem', fontWeight: 600 }}>
            Voir tout le catalogue
          </Link>
        </div>

        {categories.length > 0 && (
          <div
            role="group"
            aria-label="Filtrer les nouveautés par catégorie"
            style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}
          >
            <button
              type="button"
              aria-pressed={activeCategory === ''}
              className={`filter-pill ${activeCategory === '' ? 'active' : ''}`}
              onClick={() => setActiveCategory('')}
            >
              Tous ({videos.length})
            </button>
            {categories.map((cat) => {
              const count = videos.filter((v) => v.category_slug === cat.slug).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={activeCategory === cat.slug}
                  className={`filter-pill ${activeCategory === cat.slug ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.slug)}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        )}

        {displayedVideos.length === 0 ? (
          <div className="empty-state">
            <p style={{ color: 'var(--text-secondary)' }}>
              Aucune vidéo dans cette catégorie pour le moment.
            </p>
            <button type="button" className="btn btn-secondary" onClick={() => setActiveCategory('')}>
              Afficher toutes les catégories
            </button>
          </div>
        ) : (
          <div className="video-grid">
            {displayedVideos.slice(0, 8).map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </section>

      {/* Sélection Séries Originales */}
      {!activeCategory && seriesHighlights.length > 0 && (
        <section className="container" aria-labelledby="home-series-heading" style={{ paddingBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <h2 id="home-series-heading" style={{ fontSize: '1.45rem', fontWeight: 700 }}>
              Séries incontournables
            </h2>
            <Link to="/catalogue?type=serie" style={{ color: 'var(--accent-bright)', fontSize: '0.92rem', fontWeight: 600 }}>
              Toutes les séries
            </Link>
          </div>
          <div className="video-grid">
            {seriesHighlights.map((serie) => (
              <VideoCard key={serie.id} video={serie} />
            ))}
          </div>
        </section>
      )}

      <FaqSection />
    </main>
  );
}
