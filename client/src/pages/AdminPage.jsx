import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';

const fieldStyle = {
  width: '100%',
  padding: '0.6rem',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border-color)',
  backgroundColor: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  marginBottom: '0.75rem'
};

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
      setMessage('Vidéo ajoutée avec succès !');
      setForm({ title: '', description: '', type: 'film', release_year: 2024, duration_minutes: 90, poster_url: '', video_url: '', category_id: 1 });
      loadData();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette vidéo ?')) return;
    await apiFetch(`/videos/${id}`, { method: 'DELETE' });
    loadData();
  };

  return (
    <main className="container" style={{ padding: '2rem 1rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Administration du Catalogue</h1>
      {message && <p style={{ color: 'var(--accent)', marginBottom: '1rem' }}>{message}</p>}

      <form onSubmit={handleCreate} style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Ajouter une vidéo</h2>
        <input placeholder="Titre" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={fieldStyle} />
        <textarea placeholder="Synopsis" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} style={fieldStyle} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} style={fieldStyle}>
            <option value="film">Film</option>
            <option value="serie">Série</option>
          </select>
          <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: Number(e.target.value) })} style={fieldStyle}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input type="number" placeholder="Année" value={form.release_year} onChange={(e) => setForm({ ...form, release_year: Number(e.target.value) })} style={fieldStyle} />
          <input type="number" placeholder="Durée (min)" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })} style={fieldStyle} />
        </div>
        <input placeholder="URL de l'affiche (image)" required value={form.poster_url} onChange={(e) => setForm({ ...form, poster_url: e.target.value })} style={fieldStyle} />
        <input placeholder="URL de la vidéo (.mp4)" required value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} style={fieldStyle} />
        <button type="submit" className="btn btn-primary">Ajouter au catalogue</button>
      </form>

      <h2 style={{ marginBottom: '1rem' }}>Vidéos en ligne ({videos.length})</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {videos.map((v) => (
          <div key={v.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius)' }}>
            <div>
              <strong>{v.title}</strong> <span style={{ color: 'var(--text-secondary)' }}>({v.category_name} • {v.release_year})</span>
            </div>
            <button className="btn btn-secondary" onClick={() => handleDelete(v.id)}>Supprimer</button>
          </div>
        ))}
      </div>
    </main>
  );
}
