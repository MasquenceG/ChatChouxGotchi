import { mouthPath, type CreatureSvgProps } from './creatureSvg';

/** Hibou dessiné en SVG inline : corps arrondi, grands yeux, petites aigrettes. */
export function Owl({ mood, className }: CreatureSvgProps): JSX.Element {
  const asleep = mood === 'asleep';

  return (
    <svg
      className={className}
      viewBox="0 0 100 110"
      role="img"
      aria-label="Hibou"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Aigrettes (petites plumes) */}
      <polygon points="30,18 38,40 22,38" fill="#9c8aa5" />
      <polygon points="70,18 78,38 62,40" fill="#9c8aa5" />
      {/* Corps */}
      <ellipse cx="50" cy="58" rx="40" ry="44" fill="#b39ddb" />
      {/* Ventre */}
      <ellipse cx="50" cy="68" rx="26" ry="30" fill="#ede7f6" />
      {/* Ailes */}
      <path d="M 12 55 Q 6 80 26 92 Q 18 70 22 52 Z" fill="#9575cd" />
      <path d="M 88 55 Q 94 80 74 92 Q 82 70 78 52 Z" fill="#9575cd" />
      {/* Disques faciaux / yeux */}
      <circle cx="38" cy="52" r="15" fill="#fff" />
      <circle cx="62" cy="52" r="15" fill="#fff" />
      {asleep ? (
        <>
          <path d="M 30 52 Q 38 58 46 52" stroke="#4527a0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 54 52 Q 62 58 70 52" stroke="#4527a0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle className="creature__eye" cx="38" cy="52" r="7.5" fill="#4527a0" />
          <circle className="creature__eye" cx="62" cy="52" r="7.5" fill="#4527a0" />
          <circle cx="40.5" cy="49.5" r="2.2" fill="#fff" />
          <circle cx="64.5" cy="49.5" r="2.2" fill="#fff" />
        </>
      )}
      {/* Bec */}
      <polygon points="50,58 45,66 55,66" fill="#ffb74d" />
      {/* Bouche / sourire sous le bec */}
      <path
        d={mouthPath(mood)}
        stroke="#7e57c2"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        transform="translate(0 6)"
      />
      {asleep && (
        <text className="creature__zzz" x="80" y="28" fontSize="14">
          z
        </text>
      )}
    </svg>
  );
}
