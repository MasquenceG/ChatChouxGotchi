import type { CreatureSvgProps } from '../creatureSvg';

/** Œuf (stade initial commun aux deux personnages, avant éclosion). */
export function Egg({ className }: CreatureSvgProps): JSX.Element {
  return (
    <svg
      className={className}
      viewBox="0 0 100 110"
      role="img"
      aria-label="Œuf"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="50" cy="62" rx="34" ry="42" fill="#fff4e0" />
      {/* Mouchetures */}
      <circle cx="38" cy="50" r="4" fill="#ffd9a0" />
      <circle cx="62" cy="58" r="5" fill="#ffd9a0" />
      <circle cx="46" cy="78" r="3.5" fill="#ffd9a0" />
      <circle cx="60" cy="86" r="3" fill="#ffd9a0" />
      {/* Léger reflet */}
      <ellipse cx="40" cy="40" rx="8" ry="12" fill="#ffffff" opacity="0.5" />
    </svg>
  );
}
