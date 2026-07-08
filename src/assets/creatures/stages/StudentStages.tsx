import { Eyes, mouthPath, type CreatureSvgProps } from '../creatureSvg';

const svgProps = (label: string, className?: string) => ({
  className,
  viewBox: '0 0 100 110',
  role: 'img' as const,
  'aria-label': label,
  xmlns: 'http://www.w3.org/2000/svg',
});

/** Hérisson étudiant : piquants fournis + cartable ESIGELEC + casque de musique. */
function spikes(count: number, radius: number, length: number, fill: string) {
  return Array.from({ length: count }, (_, i) => {
    const angle = Math.PI + (i / (count - 1)) * Math.PI;
    const cx = 50 + Math.cos(angle) * radius;
    const cy = 55 + Math.sin(angle) * radius;
    const tipX = 50 + Math.cos(angle) * (radius + length);
    const tipY = 55 + Math.sin(angle) * (radius + length);
    const w = 4.5;
    const nx = Math.cos(angle + Math.PI / 2) * w;
    const ny = Math.sin(angle + Math.PI / 2) * w;
    return (
      <polygon
        key={i}
        points={`${cx - nx},${cy - ny} ${cx + nx},${cy + ny} ${tipX},${tipY}`}
        fill={fill}
      />
    );
  });
}

export function HedgehogStudent({ mood, className }: CreatureSvgProps): JSX.Element {
  return (
    <svg {...svgProps('Hérisson étudiant', className)}>
      {spikes(10, 34, 11, '#9c6f4e')}
      {/* Corps */}
      <circle cx="50" cy="56" r="38" fill="#f3d9b1" />
      <ellipse cx="50" cy="80" rx="13" ry="10" fill="#f7e6cf" />
      <circle cx="50" cy="83" r="3" fill="#5d4037" />
      {/* Joues */}
      <circle cx="34" cy="68" r="4" fill="#ffb3c6" opacity="0.6" />
      <circle cx="66" cy="68" r="4" fill="#ffb3c6" opacity="0.6" />
      {/* Yeux */}
      <Eyes mood={mood} left={{ x: 40, y: 56 }} right={{ x: 60, y: 56 }} r={4.8} />
      <path d={mouthPath(mood)} stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Casque de musique */}
      <path d="M 34 50 Q 50 32 66 50" stroke="#7b5ea7" strokeWidth="3.5" fill="none" />
      <rect x="29" y="48" width="9" height="7" rx="3" fill="#7b5ea7" />
      <rect x="62" y="48" width="9" height="7" rx="3" fill="#7b5ea7" />
      {/* Cartable (en bas à droite) */}
      <text x="65" y="100" fontSize="18">🎒</text>
    </svg>
  );
}

/** Hibou étudiant : lunettes + livre + air absorbé. */
export function OwlStudent({ mood, className }: CreatureSvgProps): JSX.Element {
  return (
    <svg {...svgProps('Hibou étudiant', className)}>
      {/* Aigrettes */}
      <polygon points="34,22 40,42 26,38" fill="#9c88b8" />
      <polygon points="66,22 60,42 74,38" fill="#9c88b8" />
      {/* Corps */}
      <ellipse cx="50" cy="62" rx="36" ry="38" fill="#b8a0d4" />
      <ellipse cx="50" cy="72" rx="22" ry="24" fill="#efe9f7" />
      {/* Disques d'yeux */}
      <circle cx="40" cy="54" r="13" fill="#fff" />
      <circle cx="60" cy="54" r="13" fill="#fff" />
      {/* Lunettes */}
      <rect x="28" y="44" width="22" height="20" rx="10" fill="none" stroke="#5d4037" strokeWidth="2.5" />
      <rect x="50" y="44" width="22" height="20" rx="10" fill="none" stroke="#5d4037" strokeWidth="2.5" />
      <line x1="50" y1="54" x2="50" y2="54" stroke="#5d4037" strokeWidth="2" />
      <line x1="22" y1="54" x2="28" y2="54" stroke="#5d4037" strokeWidth="2" />
      <line x1="72" y1="54" x2="78" y2="54" stroke="#5d4037" strokeWidth="2" />
      {/* Yeux derrière les lunettes */}
      <Eyes mood={mood} left={{ x: 40, y: 54 }} right={{ x: 60, y: 54 }} r={5.5} color="#4527a0" />
      {/* Bec */}
      <polygon points="50,64 46,71 54,71" fill="#ffb74d" />
      <path d={mouthPath(mood)} stroke="#7e57c2" strokeWidth="2" fill="none" strokeLinecap="round" transform="translate(0 7)" />
      {/* Ailes/bras tenant un livre */}
      <text x="62" y="100" fontSize="18">📚</text>
    </svg>
  );
}
