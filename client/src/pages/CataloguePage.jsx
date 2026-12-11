import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';
import VideoCard from '../components/VideoCard';

export default function CataloguePage() {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');

  useEffect(() => {
    apiFetch('/videos/categories')
      .then((data) => setCategories(data.categories))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (selectedCategory) params.append('category', selectedCategory);
    if (selectedType) params.append('type', selectedType);

    apiFetch(`/videos?${params.toString()}`)
      .then((data) => setVideos(data.videos))
      .catch(console.error);
  }, [search, selectedCategory, selectedType]);

  return (
    <main className="container" style={{ padding: '2rem 1rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Catalogue</h1>

      {/* Barre de recherche et filtres */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        marginBottom: '2rem'
      }}>
        <input
          type="search"
          placeholder="Rechercher un film ou une série..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: '1 1 240px',
            padding: '0.65rem 1rem',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)'
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: '0.65rem 1rem',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)'
          }}
        >
          <option value="">Toutes les catégories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>{cat.name}</option>
          ))}
        </select>

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          style={{
            padding: '0.65rem 1rem',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)'
          }}
        >
          <option value="">Films & Séries</option>
          <option value="film">Films</option>
          <option value="serie">Séries</option>
        </select>
      </div>

      {videos.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>Aucune vidéo ne correspond à votre recherche.</p>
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
