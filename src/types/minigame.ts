/** Types génériques pour le système de mini-jeux. */

import type { CreatureId } from '@/types/game';

/** Identifiant des mini-jeux disponibles. */
export type MinigameKind = 'guessDirection' | 'memoryMatch';

/** Résultat renvoyé par un mini-jeu à la fin. */
export interface MinigameResult {
  kind: MinigameKind;
  score: number;
  maxScore: number;
}

/** Récompense calculée à partir d'un résultat (appliquée par le reducer). */
export interface MinigameReward {
  happiness: number;
  love: number;
  currency: number;
}

/** Props communes passées à chaque composant de mini-jeu. */
export interface MinigameProps {
  /** Sprites disponibles (réutilise les personnages). */
  creatures: CreatureId[];
  /** À appeler quand le mini-jeu est terminé. */
  onFinish: (result: MinigameResult) => void;
}

/** Métadonnées d'affichage d'un mini-jeu (catalogue). */
export interface MinigameMeta {
  kind: MinigameKind;
  title: string;
  emoji: string;
  description: string;
}
