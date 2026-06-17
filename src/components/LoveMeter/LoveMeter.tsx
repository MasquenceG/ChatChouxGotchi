import { useGame } from '@/hooks/useGame';

/** Jauge d'amour du couple + libellé d'humeur de la relation. */
export function LoveMeter(): JSX.Element {
  const { state } = useGame();
  const love = Math.round(state.love);

  const status =
    love >= 80
      ? 'Inséparables 💞'
      : love >= 55
        ? 'Amoureux 💕'
        : love >= 30
          ? 'Ça refroidit… 💧'
          : 'En froid 💔';

  return (
    <div className="love-meter" aria-label="Amour du couple">
      <div className="love-meter__header">
        <span className="love-meter__title">💗 Amour du couple</span>
        <span className="love-meter__status">{status}</span>
      </div>
      <div
        className="love-meter__track"
        role="progressbar"
        aria-valuenow={love}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="love-meter__fill" style={{ width: `${love}%` }} />
      </div>
    </div>
  );
}
