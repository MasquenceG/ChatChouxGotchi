/**
 * Constantes d'équilibrage du jeu.
 * Toutes les durées sont en millisecondes, toutes les stats en points (0..100).
 */

import type { CreatureId, GameActionType, StatKey } from '@/types/game';

export const SAVE_VERSION = 1;
export const STORAGE_KEY = 'chatchouxgotchi:save:v1';

/** Bornes des stats. */
export const STAT_MIN = 0;
export const STAT_MAX = 100;

/** Intervalle du game loop (tick). 5 s en dev → ressenti vivant sans être brutal. */
export const TICK_INTERVAL_MS = 5_000;

/**
 * Decay par seconde réelle, par stat.
 * On exprime par seconde puis on multiplie par le temps écoulé (gère l'offline).
 */
export const DECAY_PER_SECOND: Record<StatKey, number> = {
  hunger: 0.15,
  energy: 0.1,
  happiness: 0.12,
};

/** Quand un personnage dort, l'énergie remonte au lieu de descendre. */
export const SLEEP_ENERGY_REGEN_PER_SECOND = 0.4;
/** Le bonheur se dégrade plus lentement pendant le sommeil. */
export const SLEEP_HAPPINESS_DECAY_FACTOR = 0.4;

/** L'amour du couple suit la moyenne du bien-être ; vitesse de convergence /s. */
export const LOVE_DRIFT_PER_SECOND = 0.05;

/** Plafond de temps offline pris en compte (24 h) pour éviter un reset brutal. */
export const MAX_OFFLINE_MS = 24 * 60 * 60 * 1000;

/** Gains appliqués par action sur les stats individuelles. */
export const ACTION_STAT_GAINS: Partial<
  Record<GameActionType, Partial<Record<StatKey, number>>>
> = {
  feed: { hunger: 35, happiness: 5 },
  play: { happiness: 25, energy: -10, hunger: -5 },
  tickle: { happiness: 20 },
};

/** Boost d'amour du couple par action. */
export const ACTION_LOVE_GAIN: Record<GameActionType, number> = {
  feed: 3,
  sleep: 2,
  play: 6,
  tickle: 10,
  cuddle: 20,
};

/** Cooldowns (ms) pour limiter le spam de certaines actions. */
export const ACTION_COOLDOWN_MS: Partial<Record<GameActionType, number>> = {
  tickle: 8_000,
  cuddle: 30_000,
};

/** Métadonnées d'affichage des personnages. */
export const CREATURE_META: Record<CreatureId, { name: string; emoji: string }> = {
  hedgehog: { name: 'Choupisson', emoji: '🦔' },
  owl: { name: 'ChatChoux', emoji: '🦉' },
};
