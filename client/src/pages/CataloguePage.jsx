import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiFetch } from '../services/api';
import VideoCard from '../components/VideoCard';
import { VideoGridSkeleton } from '../components/VideoSkeleton';
import SeoHead from '../components/SeoHead';

export default function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('category') || '';
  const selectedType = searchParams.get('type') || '';

  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(initialQuery);
  const [initialLoading, setInitialLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Debounce de 250 ms sur la saisie clavier pour éviter les requêtes multiples
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Synchronisation du mot-clé debounced dans l'URL sans bloquer le bouton Précédent
  useEffect(() => {
    setSearchParams((prev) => {
      const currentQ = prev.get('q') || '';
      if (currentQ === debouncedSearch) return prev;
      const next = new URLSearchParams(prev);
      if (debouncedSearch) {
        next.set('q', debouncedSearch);
      } else {
        next.delete('q');
      }
      return next;
    }, { replace: true });
  }, [debouncedSearch, setSearchParams]);

  useEffect(() => {
    apiFetch('/videos/categories')
      .then((data) => setCategories(data.categories))
      .catch(console.error);
  }, []);

  useEffect(() => {
    setIsUpdating(true);
    const params = new URLSearchParams();
    if (debouncedSearch) params.append('search', debouncedSearch);
    if (selectedCategory) params.append('category', selectedCategory);
    if (selectedType) params.append('type', selectedType);

    apiFetch(`/videos?${params.toString()}`)
      .then((data) => setVideos(data.videos))
      .catch(console.error)
      .finally(() => {
        setInitialLoading(false);
        setIsUpdating(false);
      });
  }, [debouncedSearch, selectedCategory, selectedType]);

  const updateFilterParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  const hasFilters = Boolean(searchInput || selectedCategory || selectedType);

  const resetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setSearchParams({});
  };

  const activeCatName = categories.find((c) => c.slug === selectedCategory)?.name;
  const seoTitle = activeCatName
    ? `Catalogue ${activeCatName} en Streaming HD`
    : selectedType === 'film'
      ? 'Films en Streaming HD'
      : selectedType === 'serie'
        ? 'Séries en Streaming HD'
        : 'Catalogue Films & Séries en Streaming';

  return (
    <main id="main-content" className="container" style={{ padding: '2.25rem 1.25rem' }}>
      <SeoHead
        title={seoTitle}
        description={`Parcourez notre ${seoTitle.toLowerCase()} sur StreamFlix : recherche instantanée, filtres par genre et lecture haute définition.`}
        canonicalPath={selectedCategory ? `/catalogue?category=${selectedCategory}` : '/catalogue'}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <h1>Catalogue</h1>
        <span role="status" aria-atomic="true" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {initialLoading ? 'Chargement...' : `${videos.length} ${videos.length > 1 ? 'titres disponibles' : 'titre disponible'}`}
        </span>
      </div>

      {/* Barre de recherche avec bouton d'effacement & filtre de format */}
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
            type="text"
            aria-label="Rechercher un film ou une série"
            placeholder="Rechercher par titre ou mot-clé..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="input-field"
            style={{
              paddingLeft: '2.6rem',
              paddingRight: searchInput ? '2.6rem' : '0.95rem',
              backgroundColor: 'var(--bg-secondary)'
            }}
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput('')}
              aria-label="Effacer la recherche"
              style={{
                position: 'absolute',
                right: '0.45rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                minWidth: '34px',
                minHeight: '34px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '6px'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <div role="group" aria-label="Filtrer par format" style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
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
              onClick={() => updateFilterParam('type', item.value)}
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
            onClick={() => updateFilterParam('category', '')}
          >
            Toutes catégories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.slug}
              className={`filter-pill ${selectedCategory === cat.slug ? 'active' : ''}`}
              onClick={() => updateFilterParam('category', cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {initialLoading ? (
        <VideoGridSkeleton count={8} />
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
        <div
          className="video-grid"
          style={{
            opacity: isUpdating ? 0.6 : 1,
            transition: 'opacity 0.18s ease'
          }}
        >
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </main>
  );
}
