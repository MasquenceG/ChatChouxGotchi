import { useCallback, useState } from 'react';

import { CoupleEvent } from '@/components/CoupleEvent/CoupleEvent';
import { CoupleMenu } from '@/components/CoupleMenu/CoupleMenu';
import { CreatureCard } from '@/components/Creature/Creature';
import { EventBanner } from '@/components/EventBanner/EventBanner';
import { LoveMeter } from '@/components/LoveMeter/LoveMeter';
import { MinigameBar } from '@/components/minigames/MinigameBar';
import { useCoupleStatus } from '@/hooks/useCoupleStatus';
import { useGame } from '@/hooks/useGame';

/** Écran principal du jeu : les deux personnages, l'amour du couple, les actions. */
export function GameScreen(): JSX.Element {
  const { state, reset } = useGame();
  const { status, established } = useCoupleStatus();
  const [hearts, setHearts] = useState(false);

  // Effet visuel "crac crac" : écran tamisé + pluie de cœurs.
  const handleCuddleEffect = useCallback(() => {
    setHearts(true);
    window.setTimeout(() => setHearts(false), 1800);
  }, []);

  // Reset confirmé : on repart d'un œuf neuf (action irréversible).
  const handleReset = useCallback(() => {
    if (window.confirm('Recommencer une nouvelle partie ? La progression actuelle sera perdue.')) {
      reset();
    }
  }, [reset]);

  return (
    <main className="game" data-hearts={hearts || undefined}>
      <header className="game__header">
        <h1 className="game__title">
          ChatChoux<span className="game__title-accent">Gotchi</span>
        </h1>
        <p className="game__subtitle">Prends soin de Choupisson 🦔 &amp; ChatChoux 🦉</p>
        <p className="game__currency" aria-label="Pièces">
          🪙 {state.currency}
        </p>
      </header>

      <EventBanner />

      <LoveMeter />

      <div className="game__couple" data-couple={status}>
        <CreatureCard id="hedgehog" />
        <div className="game__heart" aria-hidden="true">
          💞
        </div>
        <CreatureCard id="owl" />
      </div>

      <div className="game__couple-actions">
        <CoupleMenu onCuddleEffect={handleCuddleEffect} />
        {!established && (
          <p className="game__couple-lock">
            🔒 Les activités du couple se débloquent quand Choupisson et ChatChoux sont adultes.
          </p>
        )}
      </div>

      <MinigameBar />

      <footer className="game__footer">
        <button type="button" className="btn btn--ghost" onClick={handleReset}>
          ↺ Recommencer
        </button>
      </footer>

      <CoupleEvent />

      {hearts && (
        <div className="hearts-overlay" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="hearts-overlay__heart" style={{ '--i': i } as React.CSSProperties}>
              {i % 2 ? '💖' : '💗'}
            </span>
          ))}
        </div>
      )}
    </main>
  );
}
