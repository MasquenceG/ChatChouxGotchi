import { Eyes, mouthPath, type CreatureSvgProps } from '../creatureSvg';

const svgProps = (label: string, className?: string) => ({
  className,
  viewBox: '0 0 100 110',
  role: 'img' as const,
  'aria-label': label,
  xmlns: 'http://www.w3.org/2000/svg',
});

/** Bébé hibou : petit, grosse tête, sans ailes marquées. */
export function OwlBaby({ mood, className }: CreatureSvgProps): JSX.Element {
  return (
    <svg {...svgProps('Bébé hibou', className)}>
      <ellipse cx="50" cy="62" rx="32" ry="34" fill="#c5b3e0" />
      <ellipse cx="50" cy="70" rx="20" ry="22" fill="#efe9f7" />
      <circle cx="42" cy="56" r="12" fill="#fff" />
      <circle cx="58" cy="56" r="12" fill="#fff" />
      <Eyes mood={mood} left={{ x: 42, y: 56 }} right={{ x: 58, y: 56 }} r={6} color="#4527a0" />
      <polygon points="50,62 46,69 54,69" fill="#ffb74d" />
      <path d={mouthPath(mood)} stroke="#7e57c2" strokeWidth="2.2" fill="none" strokeLinecap="round" transform="translate(0 8)" />
    </svg>
  );
}

/** Enfant hibou : aigrettes naissantes, ailes esquissées. */
export function OwlChild({ mood, className }: CreatureSvgProps): JSX.Element {
  return (
    <svg {...svgProps('Jeune hibou', className)}>
      <polygon points="34,24 40,42 26,40" fill="#a896b8" />
      <polygon points="66,24 74,40 60,42" fill="#a896b8" />
      <ellipse cx="50" cy="58" rx="37" ry="40" fill="#b9a4dd" />
      <ellipse cx="50" cy="66" rx="24" ry="28" fill="#ede7f6" />
      <circle cx="40" cy="53" r="13" fill="#fff" />
      <circle cx="60" cy="53" r="13" fill="#fff" />
      <Eyes mood={mood} left={{ x: 40, y: 53 }} right={{ x: 60, y: 53 }} r={6.5} color="#4527a0" />
      <polygon points="50,60 45,68 55,68" fill="#ffb74d" />
      <path d={mouthPath(mood)} stroke="#7e57c2" strokeWidth="2.5" fill="none" strokeLinecap="round" transform="translate(0 6)" />
    </svg>
  );
}

/** Corps adulte commun, couleurs paramétrables selon la variante. */
function OwlAdultBase({
  mood,
  className,
  bodyFill,
  bellyFill,
  wingFill,
  accessory,
  label,
}: CreatureSvgProps & {
  bodyFill: string;
  bellyFill: string;
  wingFill: string;
  accessory?: JSX.Element;
  label: string;
}): JSX.Element {
  return (
    <svg {...svgProps(label, className)}>
      <polygon points="30,18 38,40 22,38" fill="#9c8aa5" />
      <polygon points="70,18 78,38 62,40" fill="#9c8aa5" />
      <ellipse cx="50" cy="58" rx="40" ry="44" fill={bodyFill} />
      <ellipse cx="50" cy="68" rx="26" ry="30" fill={bellyFill} />
      <path d="M 12 55 Q 6 80 26 92 Q 18 70 22 52 Z" fill={wingFill} />
      <path d="M 88 55 Q 94 80 74 92 Q 82 70 78 52 Z" fill={wingFill} />
      <circle cx="38" cy="52" r="15" fill="#fff" />
      <circle cx="62" cy="52" r="15" fill="#fff" />
      <Eyes mood={mood} left={{ x: 38, y: 52 }} right={{ x: 62, y: 52 }} r={7.5} color="#4527a0" />
      <polygon points="50,58 45,66 55,66" fill="#ffb74d" />
      <path d={mouthPath(mood)} stroke="#7e57c2" strokeWidth="2.5" fill="none" strokeLinecap="round" transform="translate(0 6)" />
      {accessory}
    </svg>
  );
}

/** Variante A — épanouie (plumage vif + nœud). */
export function OwlAdultA(props: CreatureSvgProps): JSX.Element {
  return (
    <OwlAdultBase
      {...props}
      label="Hibou adulte épanoui"
      bodyFill="#b39ddb"
      bellyFill="#ede7f6"
      wingFill="#9575cd"
      accessory={<text x="68" y="30" fontSize="15">🎀</text>}
    />
  );
}

/** Variante B — standard. */
export function OwlAdultB(props: CreatureSvgProps): JSX.Element {
  return (
    <OwlAdultBase
      {...props}
      label="Hibou adulte"
      bodyFill="#a890ce"
      bellyFill="#e6def2"
      wingFill="#8a6ec0"
    />
  );
}

/** Variante C — terne. */
export function OwlAdultC(props: CreatureSvgProps): JSX.Element {
  return (
    <OwlAdultBase
      {...props}
      label="Hibou adulte fatigué"
      bodyFill="#9b89b3"
      bellyFill="#ddd5e6"
      wingFill="#79669a"
    />
  );
}
