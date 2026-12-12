import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';
import VideoCard from '../components/VideoCard';

export default function CataloguePage() {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/videos/categories')
      .then((data) => setCategories(data.categories))
      .catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (selectedCategory) params.append('category', selectedCategory);
    if (selectedType) params.append('type', selectedType);

    apiFetch(`/videos?${params.toString()}`)
      .then((data) => setVideos(data.videos))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [search, selectedCategory, selectedType]);

  const hasFilters = Boolean(search || selectedCategory || selectedType);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedType('');
  };

  return (
    <main className="container" style={{ padding: '2.25rem 1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <h1>Catalogue</h1>
        <span aria-live="polite" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {videos.length} {videos.length > 1 ? 'titres disponibles' : 'titre disponible'}
        </span>
      </div>

      {/* Barre de recherche & filtre de format */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.85rem',
        alignItems: 'center',
        marginBottom: '1.15rem'
      }}>
        <div style={{ position: 'relative', flex: '1 1 260px' }}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-secondary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            aria-label="Rechercher un film ou une série"
            placeholder="Rechercher par titre ou mot-clé..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
            style={{ paddingLeft: '2.6rem', backgroundColor: 'var(--bg-secondary)' }}
          />
        </div>

        <div role="group" aria-label="Filtrer par format" style={{ display: 'flex', gap: '0.45rem' }}>
          {[
            { value: '', label: 'Tous formats' },
            { value: 'film', label: 'Films' },
            { value: 'serie', label: 'Séries' }
          ].map((item) => (
            <button
              key={item.value || 'all'}
              type="button"
              aria-pressed={selectedType === item.value}
              className={`filter-pill ${selectedType === item.value ? 'active' : ''}`}
              onClick={() => setSelectedType(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pilules de catégories */}
      {categories.length > 0 && (
        <div role="group" aria-label="Filtrer par catégorie" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <button
            type="button"
            aria-pressed={selectedCategory === ''}
            className={`filter-pill ${selectedCategory === '' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('')}
          >
            Toutes catégories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.slug}
              className={`filter-pill ${selectedCategory === cat.slug ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-secondary)', padding: '2rem 0' }}>Mise à jour des résultats...</p>
      ) : videos.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>Aucun titre ne correspond à vos critères.</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Essayez un autre mot-clé ou affichez l'ensemble du catalogue.
          </p>
          {hasFilters && (
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Réinitialiser les filtres
            </button>
          )}
        </div>
      ) : (
        <div className="video-grid">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </main>
  );
}
