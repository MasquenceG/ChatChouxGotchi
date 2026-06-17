/** Catalogue des mini-jeux et calcul de récompense (logique pure). */

import type {
  MinigameKind,
  MinigameMeta,
  MinigameResult,
  MinigameReward,
} from '@/types/minigame';

export const MINIGAMES: Record<MinigameKind, MinigameMeta> = {
  guessDirection: {
    kind: 'guessDirection',
    title: 'Gauche ou droite ?',
    emoji: '🎯',
    description: 'Devine de quel côté file le cœur. 5 manches.',
  },
  memoryMatch: {
    kind: 'memoryMatch',
    title: 'Memory des amoureux',
    emoji: '🃏',
    description: 'Retrouve les paires de Choupisson & ChatChoux.',
  },
};

export const MINIGAME_LIST: MinigameMeta[] = Object.values(MINIGAMES);

/**
 * Récompense en fonction du ratio de réussite. Plus on réussit, plus le bonus
 * de bonheur / amour / monnaie est élevé. Le couple n'est récompensé en amour
 * que si `coupleEstablished`.
 */
export const computeReward = (
  result: MinigameResult,
  coupleEstablished: boolean,
): MinigameReward => {
  const ratio = result.maxScore > 0 ? result.score / result.maxScore : 0;
  return {
    happiness: Math.round(8 + ratio * 17), // 8..25
    love: coupleEstablished ? Math.round(ratio * 10) : 0, // 0..10
    currency: Math.round(ratio * 5), // 0..5
  };
};
