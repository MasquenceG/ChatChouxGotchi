import { useEffect } from 'react';

/**
 * Boucle de jeu : appelle `onTick` à intervalle régulier,
 * ainsi qu'au retour de focus / visibilité (rattrapage offline).
 */
export function useGameLoop(onTick: () => void, intervalMs: number): void {
  useEffect(() => {
    const id = window.setInterval(onTick, intervalMs);

    const onVisible = () => {
      if (document.visibilityState === 'visible') onTick();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onTick);

    // Tick immédiat au montage pour appliquer le temps écoulé hors-ligne.
    onTick();

    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onTick);
    };
  }, [onTick, intervalMs]);
}
