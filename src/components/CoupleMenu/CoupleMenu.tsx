import { useState } from 'react';
import { Modal } from '@/components/Modal/Modal';
import { useCoupleStatus } from '@/hooks/useCoupleStatus';
import { useGame } from '@/hooks/useGame';
import { useNow } from '@/hooks/useNow';
import type { GameActionType } from '@/types/game';

interface DateButtonProps {
  action: GameActionType;
  emoji: string;
  label: string;
  description: string;
  onClick: () => void;
}

function DateButton({ action, emoji, label, description, onClick }: DateButtonProps): JSX.Element {
  const { cooldownLeft } = useGame();
  useNow();
  const left = cooldownLeft(action);

  return (
    <button
      type="button"
      className="couple-menu__activity"
      onClick={onClick}
      disabled={left > 0}
    >
      <span className="couple-menu__activity-emoji">{emoji}</span>
      <span className="couple-menu__activity-label">{label}</span>
      <span className="couple-menu__activity-desc">{description}</span>
      {left > 0 && (
        <span className="couple-menu__cooldown">{Math.ceil(left / 1000)}s</span>
      )}
    </button>
  );
}

/** Bouton d'ouverture + modal dédiée aux activités de couple. */
export function CoupleMenu({ onCuddleEffect }: { onCuddleEffect?: () => void }): JSX.Element {
  const [open, setOpen] = useState(false);
  const { established } = useCoupleStatus();
  const { tickle, cuddle, playTogether, goToRestaurant, goOnDate, watchMovie } = useGame();

  if (!established) return <></>;

  const handleCuddle = () => {
    cuddle();
    onCuddleEffect?.();
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="btn btn--couple-menu"
        onClick={() => setOpen(true)}
      >
        💞 Activités du couple
      </button>

      {open && (
        <Modal title="💞 Activités du couple" onClose={() => setOpen(false)}>
          <p className="couple-menu__intro">
            Choupisson 🦔 &amp; ChatChoux 🦉 méritent des moments ensemble…
          </p>
          <div className="couple-menu__grid">
            <DateButton
              action="goToRestaurant"
              emoji="🍽️"
              label="Sortie resto"
              description="+bonheur, +faim, +amour"
              onClick={() => { goToRestaurant(); setOpen(false); }}
            />
            <DateButton
              action="goOnDate"
              emoji="🌳"
              label="Activité ensemble"
              description="+bonheur × 2, +amour"
              onClick={() => { goOnDate(); setOpen(false); }}
            />
            <DateButton
              action="watchMovie"
              emoji="🎬"
              label="Soirée film"
              description="+bonheur, +énergie, +amour"
              onClick={() => { watchMovie(); setOpen(false); }}
            />
            <DateButton
              action="playTogether"
              emoji="🪀"
              label="Jouer ensemble"
              description="+bonheur, +amour"
              onClick={() => { playTogether(); setOpen(false); }}
            />
            <DateButton
              action="tickle"
              emoji="🤗"
              label="Guilis à ChatChoux"
              description="+bonheur (ChatChoux), +amour"
              onClick={() => { tickle(); setOpen(false); }}
            />
            <DateButton
              action="cuddle"
              emoji="💞"
              label="Crac crac"
              description="+amour ×× 🎉"
              onClick={handleCuddle}
            />
          </div>
        </Modal>
      )}
    </>
  );
}
