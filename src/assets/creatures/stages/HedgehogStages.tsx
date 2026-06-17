import { Eyes, mouthPath, type CreatureSvgProps } from '../creatureSvg';

/** Couronne de piquants (triangles) sur le demi-cercle supérieur. */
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

const svgProps = (label: string, className?: string) => ({
  className,
  viewBox: '0 0 100 110',
  role: 'img' as const,
  'aria-label': label,
  xmlns: 'http://www.w3.org/2000/svg',
});

/** Bébé hérisson : petit, peu de piquants, grands yeux. */
export function HedgehogBaby({ mood, className }: CreatureSvgProps): JSX.Element {
  return (
    <svg {...svgProps('Bébé hérisson', className)}>
      {spikes(7, 26, 7, '#b08968')}
      <circle cx="50" cy="62" r="30" fill="#f7e6cf" />
      <ellipse cx="50" cy="78" rx="11" ry="9" fill="#fff3e2" />
      <circle cx="50" cy="80" r="2.6" fill="#5d4037" />
      <Eyes mood={mood} left={{ x: 42, y: 62 }} right={{ x: 58, y: 62 }} r={5.5} />
      <path d={mouthPath(mood)} stroke="#5d4037" strokeWidth="2.2" fill="none" strokeLinecap="round" transform="translate(0 4)" />
    </svg>
  );
}

/** Enfant hérisson : taille moyenne, piquants plus fournis. */
export function HedgehogChild({ mood, className }: CreatureSvgProps): JSX.Element {
  return (
    <svg {...svgProps('Jeune hérisson', className)}>
      {spikes(10, 33, 10, '#9c6f4e')}
      <circle cx="50" cy="58" r="37" fill="#f3d9b1" />
      <ellipse cx="50" cy="80" rx="13" ry="10" fill="#f7e6cf" />
      <circle cx="50" cy="83" r="3" fill="#5d4037" />
      <circle cx="33" cy="70" r="4.5" fill="#ffb3c6" opacity="0.6" />
      <circle cx="67" cy="70" r="4.5" fill="#ffb3c6" opacity="0.6" />
      <Eyes mood={mood} left={{ x: 40, y: 58 }} right={{ x: 60, y: 58 }} r={4.8} />
      <path d={mouthPath(mood)} stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Corps adulte commun, couleur paramétrable selon la variante. */
function HedgehogAdultBase({
  mood,
  className,
  bodyFill,
  spikeFill,
  accessory,
  label,
}: CreatureSvgProps & {
  bodyFill: string;
  spikeFill: string;
  accessory?: JSX.Element;
  label: string;
}): JSX.Element {
  return (
    <svg {...svgProps(label, className)}>
      {spikes(11, 38, 12, spikeFill)}
      <circle cx="50" cy="55" r="40" fill={bodyFill} />
      <ellipse cx="50" cy="80" rx="14" ry="11" fill="#f7e6cf" />
      <circle cx="50" cy="84" r="3.2" fill="#5d4037" />
      <circle cx="32" cy="70" r="5" fill="#ffb3c6" opacity="0.6" />
      <circle cx="68" cy="70" r="5" fill="#ffb3c6" opacity="0.6" />
      <Eyes mood={mood} left={{ x: 39, y: 58 }} right={{ x: 61, y: 58 }} r={4.5} />
      <path d={mouthPath(mood)} stroke="#5d4037" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {accessory}
    </svg>
  );
}

/** Variante A — épanoui (couleurs vives + petite fleur). */
export function HedgehogAdultA(props: CreatureSvgProps): JSX.Element {
  return (
    <HedgehogAdultBase
      {...props}
      label="Hérisson adulte épanoui"
      bodyFill="#f3d9b1"
      spikeFill="#8d6e63"
      accessory={<text x="70" y="30" fontSize="16">🌸</text>}
    />
  );
}

/** Variante B — standard. */
export function HedgehogAdultB(props: CreatureSvgProps): JSX.Element {
  return (
    <HedgehogAdultBase
      {...props}
      label="Hérisson adulte"
      bodyFill="#ecd0a3"
      spikeFill="#7d5a44"
    />
  );
}

/** Variante C — terne (soins moins assidus). */
export function HedgehogAdultC(props: CreatureSvgProps): JSX.Element {
  return (
    <HedgehogAdultBase
      {...props}
      label="Hérisson adulte fatigué"
      bodyFill="#d9c3a3"
      spikeFill="#6b5240"
    />
  );
}
