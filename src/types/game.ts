/**
 * Types stricts du jeu ChatChouxGotchi.
 * Tout l'état du jeu est sérialisable (localStorage).
 */

/** Identifiant des deux personnages. */
export type CreatureId = 'hedgehog' | 'owl';

/** Les stats individuelles d'un personnage. Valeurs bornées 0..100. */
export interface CreatureStats {
  /** Faim : 100 = repu, 0 = affamé. */
  hunger: number;
  /** Énergie : 100 = en forme, 0 = épuisé. */
  energy: number;
  /** Bonheur : 100 = ravi, 0 = triste. */
  happiness: number;
  /** Santé : 100 = en pleine forme, 0 = mal en point. Baisse seule lentement,
   *  et plus vite si la faim ou l'énergie sont au plancher. */
  health: number;
}

/** Clés de stats individuelles, utiles pour itérer (barres, decay…). */
export type StatKey = keyof CreatureStats;

/** État complet d'un personnage. */
export interface Creature {
  id: CreatureId;
  /** Nom affiché. */
  name: string;
  /** Emoji de référence (fallback / accessibilité). */
  emoji: string;
  stats: CreatureStats;
  /** Le personnage dort-il ? (modifie le decay et l'UI). */
  asleep: boolean;
}

/** Toutes les actions déclenchables par le joueur. */
export type GameActionType =
  | 'feed' // nourrir un personnage
  | 'sleep' // endormir / réveiller un personnage
  | 'play' // jouer avec un personnage
  | 'tickle' // guilis (les deux ensemble)
  | 'cuddle'; // crac crac (les deux ensemble) 💞

/** Cible d'une action : un personnage précis, ou le couple. */
export type ActionTarget = CreatureId | 'couple';

/** État global du jeu, persisté tel quel. */
export interface GameState {
  /** Version du schéma de sauvegarde, pour migrations futures. */
  version: number;
  hedgehog: Creature;
  owl: Creature;
  /** Amour du couple : 0..100. */
  love: number;
  /** Timestamp (ms) du dernier tick appliqué — sert au decay hors-ligne. */
  lastTick: number;
  /** Cooldowns par action (timestamp ms de fin de cooldown). */
  cooldowns: Partial<Record<GameActionType, number>>;
}

/** Action du reducer. */
export type GameDispatchAction =
  | { type: 'ACTION'; action: GameActionType; target: ActionTarget; now: number }
  | { type: 'TICK'; now: number }
  | { type: 'RESET' }
  | { type: 'HYDRATE'; state: GameState };
