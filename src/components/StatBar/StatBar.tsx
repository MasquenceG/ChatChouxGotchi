import type { StatKey } from '@/types/game';

interface StatBarProps {
  statKey: StatKey;
  label: string;
  /** 0..100 */
  value: number;
}

/** Barre de jauge réutilisable. Couleur dérivée du niveau. */
export function StatBar({ statKey, label, value }: StatBarProps): JSX.Element {
  const pct = Math.round(value);
  const level = pct <= 25 ? 'low' : pct <= 55 ? 'mid' : 'high';

  return (
    <div className="stat-bar" data-stat={statKey}>
      <span className="stat-bar__label">{label}</span>
      <div
        className="stat-bar__track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="stat-bar__fill"
          data-level={level}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="stat-bar__value">{pct}</span>
    </div>
  );
}
