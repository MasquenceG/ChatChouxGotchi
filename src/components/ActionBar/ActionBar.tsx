import { useGame } from '@/hooks/useGame';
import { useNow } from '@/hooks/useNow';
import type { GameActionType } from '@/types/game';

/** Bouton d'action de couple avec gestion du cooldown affiché. */
function CoupleButton({
  action,
  label,
  className,
  onClick,
}: {
  action: GameActionType;
  label: string;
  className: string;
  onClick: () => void;
}): JSX.Element {
  const { cooldownLeft } = useGame();
  useNow(); // force le rerender pour décrémenter le cooldown
  const left = cooldownLeft(action);
  const disabled = left > 0;

  return (
    <button
      type="button"
      className={`btn ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
      {disabled && <span className="btn__cooldown">{Math.ceil(left / 1000)}s</span>}
    </button>
  );
}

interface ActionBarProps {
  /** Effet visuel optionnel déclenché en plus du dispatch "crac crac". */
  onCuddleEffect?: () => void;
}

/** Actions partagées par le couple (guilis, crac crac). */
export function ActionBar({ onCuddleEffect }: ActionBarProps): JSX.Element {
  const { tickle, cuddle } = useGame();

  const handleCuddle = () => {
    cuddle();
    onCuddleEffect?.();
  };

  return (
    <div className="action-bar" aria-label="Actions du couple">
      <CoupleButton
        action="tickle"
        label="🤗 Guilis"
        className="btn--tickle"
        onClick={tickle}
      />
      <CoupleButton
        action="cuddle"
        label="💞 Crac crac"
        className="btn--cuddle"
        onClick={handleCuddle}
      />
    </div>
  );
}
