export default function FlagLogo({ small = false }) {
  return <span className={`flag-logo ${small ? 'flag-logo-small' : ''}`} aria-label="Amerika bayrağı">
    <svg viewBox="0 0 64 48" role="img" aria-hidden="true">
      <defs><clipPath id="usaFlagClip"><rect width="64" height="48" rx="5" /></clipPath></defs>
      <g clipPath="url(#usaFlagClip)">
        <rect width="64" height="48" fill="#fff" />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x="0" y={i * 48 / 7} width="64" height={48 / 13 * 1.02} fill="#bf2638" />)}
        <rect width="29" height="25.85" fill="#17345f" />
        {Array.from({ length: 5 }, (_, row) => Array.from({ length: row % 2 ? 3 : 4 }, (_, col) => <circle key={`${row}-${col}`} cx={(row % 2 ? 7 : 3.8) + col * 7.1} cy={3.2 + row * 4.8} r="1.05" fill="#fff" />))}
      </g>
    </svg>
  </span>;
}
