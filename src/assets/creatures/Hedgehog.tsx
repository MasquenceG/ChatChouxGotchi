import { mouthPath, type CreatureSvgProps } from './creatureSvg';

/** Hérisson dessiné en SVG inline. Les piquants sont des triangles autour du dos. */
export function Hedgehog({ mood, className }: CreatureSvgProps): JSX.Element {
  const asleep = mood === 'asleep';

  // Génère une couronne de piquants sur la partie haute/arrière.
  const spikes = Array.from({ length: 11 }, (_, i) => {
    const angle = Math.PI + (i / 10) * Math.PI; // demi-cercle supérieur
    const cx = 50 + Math.cos(angle) * 38;
    const cy = 50 + Math.sin(angle) * 38;
    const tipX = 50 + Math.cos(angle) * 50;
    const tipY = 50 + Math.sin(angle) * 50;
    const w = 5;
    const nx = Math.cos(angle + Math.PI / 2) * w;
    const ny = Math.sin(angle + Math.PI / 2) * w;
    return (
      <polygon
        key={i}
        points={`${cx - nx},${cy - ny} ${cx + nx},${cy + ny} ${tipX},${tipY}`}
        fill="#8d6e63"
      />
    );
  });

  return (
    <svg
      className={className}
      viewBox="0 0 100 110"
      role="img"
      aria-label="Hérisson"
      xmlns="http://www.w3.org/2000/svg"
    >
      {spikes}
      {/* Corps */}
      <circle cx="50" cy="55" r="40" fill="#f3d9b1" />
      {/* Museau */}
      <ellipse cx="50" cy="80" rx="14" ry="11" fill="#f7e6cf" />
      <circle cx="50" cy="84" r="3.2" fill="#5d4037" />
      {/* Joues */}
      <circle cx="32" cy="70" r="5" fill="#ffb3c6" opacity="0.6" />
      <circle cx="68" cy="70" r="5" fill="#ffb3c6" opacity="0.6" />
      {/* Yeux */}
      {asleep ? (
        <>
          <path d="M 33 60 Q 39 64 45 60" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 55 60 Q 61 64 67 60" stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle className="creature__eye" cx="39" cy="58" r="4.5" fill="#3e2723" />
          <circle className="creature__eye" cx="61" cy="58" r="4.5" fill="#3e2723" />
          <circle cx="40.5" cy="56.5" r="1.4" fill="#fff" />
          <circle cx="62.5" cy="56.5" r="1.4" fill="#fff" />
        </>
      )}
      {/* Bouche */}
      <path
        d={mouthPath(mood)}
        stroke="#5d4037"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {asleep && (
        <text className="creature__zzz" x="78" y="30" fontSize="14">
          z
        </text>
      )}
    </svg>
  );
}
