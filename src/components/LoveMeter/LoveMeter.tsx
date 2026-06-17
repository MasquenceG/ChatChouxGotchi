import { useCoupleStatus } from '@/hooks/useCoupleStatus';
import type { CoupleStatus } from '@/types/game';

const STATUS_LABEL: Record<CoupleStatus, string> = {
  locked: '🔒 Couple à venir',
  distant: 'Encore timides… 💧',
  close: 'Amoureux 💕',
  inseparable: 'Inséparables 💞',
};

/** Jauge d'amour du couple + libellé de complicité (verrouillée avant l'âge adulte). */
export function LoveMeter(): JSX.Element {
  const { status, established, love } = useCoupleStatus();
  const value = Math.round(love);

  return (
    <div className="love-meter" data-locked={!established || undefined} aria-label="Amour du couple">
      <div className="love-meter__header">
        <span className="love-meter__title">💗 Amour du couple</span>
        <span className="love-meter__status">{STATUS_LABEL[status]}</span>
      </div>
      <div
        className="love-meter__track"
        role="progressbar"
        aria-valuenow={established ? value : 0}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="love-meter__fill"
          style={{ width: established ? `${value}%` : '0%' }}
        />
      </div>
    </div>
  );
}
