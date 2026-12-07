/**
 * Self-contained SVG avatar data generator to avoid any external network dependency.
 */
export function getArtistAvatarSvg(name: string, accentColor: string = '#D8FF54'): string {
  const initials = name
    .split(' ')
    .map(p => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <defs>
      <linearGradient id="grad-${name.replace(/\s+/g, '')}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#18181B" />
        <stop offset="100%" stop-color="#27272A" />
      </linearGradient>
    </defs>
    <circle cx="50" cy="50" r="48" fill="url(#grad-${name.replace(/\s+/g, '')})" stroke="${accentColor}" stroke-width="2" />
    <circle cx="50" cy="38" r="16" fill="#3F3F46" />
    <path d="M26 80 C26 62, 74 62, 74 80 Z" fill="#3F3F46" />
    <text x="50" y="55" font-family="sans-serif" font-weight="700" font-size="20" fill="${accentColor}" text-anchor="middle" dominant-baseline="middle">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
