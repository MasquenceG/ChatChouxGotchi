import type { Mood } from '@/hooks/useCreatureStats';

export interface CreatureSvgProps {
  mood: Mood;
  /** Classe CSS additionnelle (animations d'action ponctuelles). */
  className?: string | undefined;
}

/** Paramètres pour dessiner une paire d'yeux partagée entre les stades. */
export interface EyesProps {
  mood: Mood;
  /** Centres des deux yeux. */
  left: { x: number; y: number };
  right: { x: number; y: number };
  /** Rayon de l'iris (yeux ouverts). */
  r?: number;
  /** Couleur de l'iris. */
  color?: string;
}

/**
 * Paire d'yeux réutilisable : arcs fermés si endormi, sinon iris + reflet.
 * Les iris portent la classe `creature__eye` (animation de clignement en SCSS).
 */
export function Eyes({
  mood,
  left,
  right,
  r = 4.5,
  color = '#3e2723',
}: EyesProps): JSX.Element {
  if (mood === 'asleep') {
    return (
      <>
        <path
          d={`M ${left.x - 6} ${left.y} Q ${left.x} ${left.y + 4} ${left.x + 6} ${left.y}`}
          stroke={color}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M ${right.x - 6} ${right.y} Q ${right.x} ${right.y + 4} ${right.x + 6} ${right.y}`}
          stroke={color}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </>
    );
  }
  return (
    <>
      <circle className="creature__eye" cx={left.x} cy={left.y} r={r} fill={color} />
      <circle className="creature__eye" cx={right.x} cy={right.y} r={r} fill={color} />
      <circle cx={left.x + 1.5} cy={left.y - 1.5} r={r * 0.32} fill="#fff" />
      <circle cx={right.x + 1.5} cy={right.y - 1.5} r={r * 0.32} fill="#fff" />
    </>
  );
}

/** Chemin SVG de la bouche selon l'humeur (réutilisé par les deux persos). */
export function mouthPath(mood: Mood): string {
  switch (mood) {
    case 'happy':
      return 'M 40 70 Q 50 82 60 70'; // sourire
    case 'sad':
      return 'M 40 78 Q 50 68 60 78'; // moue
    case 'asleep':
      return 'M 43 74 Q 50 78 57 74'; // léger
    case 'neutral':
    default:
      return 'M 42 74 L 58 74'; // trait
  }
}
