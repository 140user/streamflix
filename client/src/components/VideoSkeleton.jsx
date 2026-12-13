export function VideoGridSkeleton({ count = 8 }) {
  return (
    <div className="video-grid" aria-busy="true" aria-label="Chargement des vidéos">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border-color)',
            overflow: 'hidden'
          }}
        >
          <div className="skeleton-box" style={{ width: '100%', aspectRatio: '16 / 9', borderRadius: 0 }} />
          <div style={{ padding: '0.95rem 1rem' }}>
            <div className="skeleton-box" style={{ height: '18px', width: '74%', marginBottom: '0.55rem' }} />
            <div className="skeleton-box" style={{ height: '13px', width: '52%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <section
      aria-hidden="true"
      style={{
        minHeight: '66vh',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '4rem 0 3.5rem',
        marginBottom: '2.5rem',
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        <div className="skeleton-box" style={{ height: '26px', width: '170px', borderRadius: '999px', marginBottom: '1rem' }} />
        <div className="skeleton-box" style={{ height: '48px', maxWidth: '460px', width: '85%', marginBottom: '1rem' }} />
        <div className="skeleton-box" style={{ height: '18px', maxWidth: '520px', width: '92%', marginBottom: '0.5rem' }} />
        <div className="skeleton-box" style={{ height: '18px', maxWidth: '400px', width: '70%', marginBottom: '1.75rem' }} />
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="skeleton-box" style={{ height: '44px', width: '195px', borderRadius: 'var(--radius)' }} />
          <div className="skeleton-box" style={{ height: '44px', width: '180px', borderRadius: 'var(--radius)' }} />
        </div>
      </div>
    </section>
  );
}
