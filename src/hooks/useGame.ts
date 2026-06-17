import { useContext } from 'react';
import { GameContext, type GameContextValue } from '@/context/GameContext';

/** Accès au contexte du jeu. Lève une erreur si utilisé hors du Provider. */
export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame doit être utilisé à l’intérieur de <GameProvider>.');
  }
  return ctx;
}
