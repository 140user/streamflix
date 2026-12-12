export default function Logo({ size = 'md' }) {
  const iconSize = size === 'sm' ? 28 : 34;
  const fontSize = size === 'sm' ? '1.2rem' : '1.45rem';

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.6rem',
      fontWeight: 800,
      fontSize,
      letterSpacing: '-0.5px',
      lineHeight: 1
    }}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="streamflix-logo-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22B5A5" />
            <stop offset="100%" stopColor="#1B998B" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="14"
          fill="#10211F"
          stroke="url(#streamflix-logo-grad)"
          strokeWidth="3.5"
        />
        <path
          d="M25 19L46 32L25 45V19Z"
          fill="url(#streamflix-logo-grad)"
        />
      </svg>
      <span>
        <span style={{ color: 'var(--text-primary)' }}>STREAM</span>
        <span style={{ color: 'var(--accent)' }}>FLIX</span>
      </span>
    </span>
  );
}
