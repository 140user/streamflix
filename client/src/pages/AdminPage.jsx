import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';
import SeoHead from '../components/SeoHead';

const INITIAL_FORM = {
  title: '',
  description: '',
  type: 'film',
  release_year: 2024,
  duration_minutes: 95,
  poster_url: '',
  video_url: '',
  category_id: 1
};

export default function AdminPage() {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [logs, setLogs] = useState([]);
  const [storageEngine, setStorageEngine] = useState('MongoDB');
  const [logFilter, setLogFilter] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState('');

  const loadLogs = (eventType = logFilter) => {
    const query = eventType ? `?event=${encodeURIComponent(eventType)}&limit=15` : '?limit=15';
    apiFetch(`/videos/admin/logs${query}`)
      .then((d) => {
        setLogs(d.logs || []);
        if (d.storageEngine) setStorageEngine(d.storageEngine);
      })
      .catch(console.error);
  };

  const loadData = () => {
    apiFetch('/videos').then((d) => setVideos(d.videos)).catch(console.error);
    apiFetch('/videos/categories').then((d) => setCategories(d.categories)).catch(console.error);
    loadLogs(logFilter);
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadLogs(logFilter);
  }, [logFilter]);

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...INITIAL_FORM, category_id: categories[0]?.id || 1 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      if (editingId) {
        await apiFetch(`/videos/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(form)
        });
        setMessage('Vidéo modifiée avec succès.');
      } else {
        await apiFetch('/videos', {
          method: 'POST',
          body: JSON.stringify(form)
        });
        setMessage('Vidéo publiée au catalogue.');
      }
      resetForm();
      loadData();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (video) => {
    setEditingId(video.id);
    setForm({
      title: video.title,
      description: video.description,
      type: video.type,
      release_year: video.release_year,
      duration_minutes: video.duration_minutes,
      poster_url: video.poster_url,
      video_url: video.video_url,
      category_id: video.category_id
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (deletingId) return;
    if (!window.confirm('Supprimer définitivement cette vidéo du catalogue ?')) return;
    setDeletingId(id);
    try {
      await apiFetch(`/videos/${id}`, { method: 'DELETE' });
      if (editingId === id) resetForm();
      setMessage('Vidéo supprimée du catalogue.');
      loadData();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main id="main-content" className="container" style={{ padding: '2.25rem 1.25rem' }}>
      <SeoHead title="Administration du catalogue" canonicalPath="/admin" noindex />
      <h1 style={{ marginBottom: '1.5rem' }}>Administration du catalogue</h1>
      {message && (
        <div role="status" className="status-banner" style={{ marginBottom: '1.5rem' }}>
          {message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: `1px solid ${editingId ? 'var(--accent)' : 'var(--border-color)'}`,
          padding: '1.75rem',
          borderRadius: 'var(--radius)',
          marginBottom: '2.5rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.3rem' }}>
            {editingId ? `Modifier : ${form.title}` : 'Ajouter un nouveau titre'}
          </h2>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={resetForm} style={{ minHeight: '38px', padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}>
              Annuler la modification
            </button>
          )}
        </div>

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
            <input id="admin-year" type="number" min={1901} max={2100} className="input-field" value={form.release_year} onChange={(e) => setForm({ ...form, release_year: Number(e.target.value) })} />
          </div>

          <div>
            <label htmlFor="admin-duration" className="form-label">Durée (minutes)</label>
            <input id="admin-duration" type="number" min={1} max={1200} className="input-field" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })} />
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

        <button type="submit" disabled={submitting} className="btn btn-primary">
          {submitting
            ? 'Enregistrement...'
            : editingId
              ? 'Enregistrer les modifications'
              : 'Publier au catalogue'}
        </button>
      </form>

      <h2 style={{ marginBottom: '1rem', fontSize: '1.35rem' }}>Titres en ligne ({videos.length})</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '3rem' }}>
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
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/poster-fallback.svg'; }}
                style={{ width: '64px', height: '38px', objectFit: 'cover', borderRadius: '6px', backgroundColor: '#000' }}
              />
              <div>
                <strong style={{ display: 'block', fontSize: '0.98rem' }}>{v.title}</strong>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                  {v.category_name} · {v.type === 'film' ? 'Film' : 'Série'} · {v.release_year} · {v.duration_minutes} min
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ minHeight: '38px', padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}
                onClick={() => handleStartEdit(v)}
              >
                Modifier
              </button>
              <button
                type="button"
                disabled={deletingId === v.id}
                className="btn btn-secondary"
                style={{ minHeight: '38px', padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}
                onClick={() => handleDelete(v.id)}
              >
                {deletingId === v.id ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Journal d'activité NoSQL MongoDB (Compétence 5 DWWM) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <div>
            <h2 style={{ marginBottom: '0.25rem', fontSize: '1.3rem' }}>Journal d'activité récent (SGBD NoSQL MongoDB)</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
              Moteur actif : <strong style={{ color: 'var(--accent-bright)' }}>{storageEngine}</strong> — documents indexés par <code>timestamp</code> et <code>event</code>.
            </p>
          </div>
          <div style={{ minWidth: '210px' }}>
            <label htmlFor="admin-log-filter" className="sr-only">Filtrer par événement NoSQL</label>
            <select
              id="admin-log-filter"
              aria-label="Filtrer les journaux NoSQL par événement"
              className="input-field"
              value={logFilter}
              onChange={(e) => setLogFilter(e.target.value)}
            >
              <option value="">Tous les événements</option>
              <option value="USER_LOGIN">Connexions (USER_LOGIN)</option>
              <option value="USER_REGISTERED">Inscriptions (USER_REGISTERED)</option>
              <option value="VIDEO_CREATED">Ajouts catalogue (VIDEO_CREATED)</option>
              <option value="VIDEO_UPDATED">Modifications (VIDEO_UPDATED)</option>
              <option value="VIDEO_DELETED">Suppressions (VIDEO_DELETED)</option>
              <option value="VIDEO_WATCHED">Visionnages (VIDEO_WATCHED)</option>
            </select>
          </div>
        </div>
        {logs.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Aucun événement enregistré pour le moment.</p>
        ) : (
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius)',
            padding: '1rem 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
            fontSize: '0.85rem'
          }}>
            {logs.map((log) => (
              <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <span>
                  <strong style={{ color: 'var(--accent-bright)' }}>{log.event}</strong>
                  {log.title ? ` — ${log.title}` : ''}
                  {log.username ? ` (${log.username})` : ''}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {new Date(log.timestamp).toLocaleString('fr-FR')}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
