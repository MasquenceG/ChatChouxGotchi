import { Modal } from '@/components/Modal/Modal';
import { useCoupleStatus } from '@/hooks/useCoupleStatus';
import { useGame } from '@/hooks/useGame';

/**
 * Événement spécial déclenché quand l'amour du couple atteint le maximum.
 * S'affiche une seule fois (acquittement persistant).
 */
export function CoupleEvent(): JSX.Element | null {
  const { loveMaxed } = useCoupleStatus();
  const { ackLoveMaxed } = useGame();

  if (!loveMaxed) return null;

  return (
    <Modal title="💞 Amour au maximum !" onClose={ackLoveMaxed}>
      <div className="couple-event">
        <p className="couple-event__emoji" aria-hidden="true">
          🦔💞🦉
        </p>
        <p className="couple-event__text">
          Choupisson et ChatChoux s'aiment à la folie ! Leur complicité est
          totale. Continue de prendre soin d'eux. 🥰
        </p>
        <button type="button" className="btn btn--cuddle" onClick={ackLoveMaxed}>
          ❤️ Trop mignon !
        </button>
      </div>
    </Modal>
  );
}
