import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';

export default function AdminPage() {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: '', description: '', type: 'film', release_year: 2024,
    duration_minutes: 90, poster_url: '', video_url: '', category_id: 1
  });
  const [message, setMessage] = useState('');

  const loadData = () => {
    apiFetch('/videos').then((d) => setVideos(d.videos)).catch(console.error);
    apiFetch('/videos/categories').then((d) => setCategories(d.categories)).catch(console.error);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/videos', { method: 'POST', body: JSON.stringify(form) });
      setMessage('Vidéo publiée au catalogue.');
      setForm({ title: '', description: '', type: 'film', release_year: 2024, duration_minutes: 90, poster_url: '', video_url: '', category_id: categories[0]?.id || 1 });
      loadData();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer définitivement cette vidéo du catalogue ?')) return;
    await apiFetch(`/videos/${id}`, { method: 'DELETE' });
    loadData();
  };

  return (
    <main className="container" style={{ padding: '2.25rem 1.25rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Administration du catalogue</h1>
      {message && (
        <div role="status" className="status-banner" style={{ marginBottom: '1.5rem' }}>
          {message}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          padding: '1.75rem',
          borderRadius: 'var(--radius)',
          marginBottom: '2.5rem'
        }}
      >
        <h2 style={{ marginBottom: '1.25rem', fontSize: '1.3rem' }}>Ajouter un nouveau titre</h2>

        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="admin-title" className="form-label">Titre</label>
          <input id="admin-title" className="input-field" placeholder="Ex : Sintel" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="admin-desc" className="form-label">Synopsis</label>
          <textarea id="admin-desc" className="input-field" rows={3} placeholder="Résumé de l'histoire..." required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label htmlFor="admin-type" className="form-label">Format</label>
            <select id="admin-type" className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="film">Film</option>
              <option value="serie">Série</option>
            </select>
          </div>

          <div>
            <label htmlFor="admin-category" className="form-label">Catégorie</label>
            <select id="admin-category" className="input-field" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: Number(e.target.value) })}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="admin-year" className="form-label">Année de sortie</label>
            <input id="admin-year" type="number" className="input-field" value={form.release_year} onChange={(e) => setForm({ ...form, release_year: Number(e.target.value) })} />
          </div>

          <div>
            <label htmlFor="admin-duration" className="form-label">Durée (minutes)</label>
            <input id="admin-duration" type="number" className="input-field" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <label htmlFor="admin-poster" className="form-label">URL de l'affiche (image)</label>
            <input id="admin-poster" type="url" className="input-field" placeholder="https://..." required value={form.poster_url} onChange={(e) => setForm({ ...form, poster_url: e.target.value })} />
          </div>

          <div>
            <label htmlFor="admin-video" className="form-label">URL du flux vidéo (.mp4)</label>
            <input id="admin-video" type="url" className="input-field" placeholder="https://..." required value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} />
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          Publier au catalogue
        </button>
      </form>

      <h2 style={{ marginBottom: '1rem', fontSize: '1.35rem' }}>Titres en ligne ({videos.length})</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {videos.map((v) => (
          <div
            key={v.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              padding: '0.85rem 1.15rem',
              borderRadius: 'var(--radius)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <img
                src={v.poster_url}
                alt=""
                aria-hidden="true"
                style={{ width: '64px', height: '38px', objectFit: 'cover', borderRadius: '6px', backgroundColor: '#000' }}
              />
              <div>
                <strong style={{ display: 'block', fontSize: '0.98rem' }}>{v.title}</strong>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                  {v.category_name} · {v.type === 'film' ? 'Film' : 'Série'} · {v.release_year}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ minHeight: '38px', padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}
              onClick={() => handleDelete(v.id)}
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
