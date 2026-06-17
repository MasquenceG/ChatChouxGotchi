import { useCoupleStatus } from '@/hooks/useCoupleStatus';
import { useGame } from '@/hooks/useGame';
import { useNow } from '@/hooks/useNow';
import type { GameActionType } from '@/types/game';

/** Bouton d'action de couple avec gestion du cooldown affiché et du verrou. */
function CoupleButton({
  action,
  label,
  className,
  onClick,
  locked,
}: {
  action: GameActionType;
  label: string;
  className: string;
  onClick: () => void;
  locked: boolean;
}): JSX.Element {
  const { cooldownLeft } = useGame();
  useNow(); // force le rerender pour décrémenter le cooldown
  const left = cooldownLeft(action);
  const disabled = locked || left > 0;

  return (
    <button
      type="button"
      className={`btn ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
      {!locked && left > 0 && (
        <span className="btn__cooldown">{Math.ceil(left / 1000)}s</span>
      )}
    </button>
  );
}

interface ActionBarProps {
  /** Effet visuel optionnel déclenché en plus du dispatch "crac crac". */
  onCuddleEffect?: () => void;
}

/** Actions partagées par le couple (guilis, jouer ensemble, crac crac). */
export function ActionBar({ onCuddleEffect }: ActionBarProps): JSX.Element {
  const { tickle, cuddle, playTogether } = useGame();
  const { established } = useCoupleStatus();
  const locked = !established;

  const handleCuddle = () => {
    cuddle();
    onCuddleEffect?.();
  };

  return (
    <div className="action-bar" aria-label="Actions du couple" data-locked={locked || undefined}>
      {locked && (
        <p className="action-bar__lock">
          🔒 Les actions de couple se débloquent quand Choupisson et ChatChoux
          sont adultes.
        </p>
      )}
      <div className="action-bar__buttons">
        <CoupleButton
          action="tickle"
          label="🤗 Guilis"
          className="btn--tickle"
          onClick={tickle}
          locked={locked}
        />
        <CoupleButton
          action="playTogether"
          label="🪀 Jouer ensemble"
          className="btn--play"
          onClick={playTogether}
          locked={locked}
        />
        <CoupleButton
          action="cuddle"
          label="💞 Crac crac"
          className="btn--cuddle"
          onClick={handleCuddle}
          locked={locked}
        />
      </div>
    </div>
  );
}
