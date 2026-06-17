/**
 * Constantes d'équilibrage du jeu.
 * Toutes les durées sont en millisecondes, toutes les stats en points (0..100).
 */

import type { CreatureId, GameActionType, StatKey } from '@/types/game';

export const SAVE_VERSION = 3;
export const STORAGE_KEY = 'chatchouxgotchi:save:v3';

/** Bornes des stats. */
export const STAT_MIN = 0;
export const STAT_MAX = 100;

/** Intervalle du game loop (tick). 5 s en dev → ressenti vivant sans être brutal. */
export const TICK_INTERVAL_MS = 5_000;

/**
 * Decay par seconde réelle, par stat.
 * On exprime par seconde puis on multiplie par le temps écoulé (gère l'offline).
 */
// Rythme « Tamagotchi » : une stat pleine se vide en ~3 h (10 800 s).
export const DECAY_PER_SECOND: Record<StatKey, number> = {
  hunger: 0.0093, // ~3 h
  energy: 0.0067, // ~4 h (un peu plus lent)
  happiness: 0.0079, // ~3,5 h
  health: 0.0028, // ~10 h : la santé baisse lentement d'elle-même
};

/** Seuil de stat « au plancher » qui met la santé en danger. */
export const HEALTH_DANGER_THRESHOLD = 15;
/** Decay de santé additionnel par seconde, par stat critique (faim/énergie basses). */
export const HEALTH_PENALTY_PER_SECOND = 0.01;

// --- Maux passagers (saleté & maladie) -------------------------------------

/** Probabilité par seconde qu'une saleté apparaisse (si pas déjà sale).
 *  ~1/3600 ⇒ en moyenne une saleté par heure de présence. */
export const DIRT_APPEAR_PER_SECOND = 1 / 3600;
/** Probabilité de base par seconde de tomber malade (si sain). ~1/14400 ⇒ ~1/4 h. */
export const SICK_APPEAR_PER_SECOND = 1 / 14_400;
/** Multiplicateur de risque de maladie quand la santé est basse (≤ seuil). */
export const SICK_LOW_HEALTH_MULTIPLIER = 4;
/** Seuil de santé basse qui augmente le risque de maladie. */
export const SICK_HEALTH_THRESHOLD = 40;
/** Nombre de doses de soin nécessaires pour guérir une maladie. */
export const SICK_DOSES_REQUIRED = 3;

/** Decay de bonheur additionnel par seconde quand le personnage est sale. */
export const DIRTY_HAPPINESS_PENALTY_PER_SECOND = 0.01;
/** Decay de santé additionnel par seconde quand le personnage est malade. */
export const SICK_HEALTH_PENALTY_PER_SECOND = 0.02;
/** Les soins (gains d'action) sont moins efficaces quand le perso est malade. */
export const SICK_GAIN_FACTOR = 0.5;

/** Quand un personnage dort, l'énergie remonte au lieu de descendre. */
export const SLEEP_ENERGY_REGEN_PER_SECOND = 1.2;
/** Le bonheur se dégrade plus lentement pendant le sommeil. */
export const SLEEP_HAPPINESS_DECAY_FACTOR = 0.4;

/** L'amour du couple suit la moyenne du bien-être ; vitesse de convergence /s.
 *  ~0.002/s = convergence douce sur plusieurs minutes (cohérent avec le decay ~3 h). */
export const LOVE_DRIFT_PER_SECOND = 0.002;

/** Plafond de temps offline pris en compte (24 h) pour éviter un reset brutal. */
export const MAX_OFFLINE_MS = 24 * 60 * 60 * 1000;

/** Gains appliqués par action sur les stats individuelles. */
export const ACTION_STAT_GAINS: Partial<
  Record<GameActionType, Partial<Record<StatKey, number>>>
> = {
  feed: { hunger: 35, happiness: 5, health: 3 },
  play: { happiness: 25, energy: -10, hunger: -5 },
  clean: { happiness: 8 },
  heal: { health: 15 },
  tickle: { happiness: 20 },
};

/** Boost d'amour du couple par action. */
export const ACTION_LOVE_GAIN: Record<GameActionType, number> = {
  feed: 3,
  sleep: 2,
  play: 6,
  clean: 2,
  heal: 4,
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
