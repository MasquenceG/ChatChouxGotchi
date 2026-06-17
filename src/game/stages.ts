/**
 * Logique pure du cycle de vie (évolution œuf → bébé → enfant → adulte).
 */

import {
  ADULT_VARIANT_THRESHOLDS,
  HAPPINESS_ACCUM_ALPHA,
  STAGE_DECAY_MULTIPLIER,
  STAGE_DURATIONS_MS,
  STAGE_ORDER,
} from '@/game/config';
import type { AdultVariant, Creature, LifeStage } from '@/types/game';

/** Stade suivant dans l'ordre, ou null si déjà au dernier. */
const nextStage = (stage: LifeStage): LifeStage | null => {
  const i = STAGE_ORDER.indexOf(stage);
  return i >= 0 && i < STAGE_ORDER.length - 1 ? STAGE_ORDER[i + 1]! : null;
};

/** Multiplicateur de decay lié au stade (l'œuf ne décline pas, le bébé décline vite). */
export const stageDecayMultiplier = (stage: LifeStage): number =>
  STAGE_DECAY_MULTIPLIER[stage];

/** Choisit la variante adulte selon le bonheur moyen cumulé. */
export const pickAdultVariant = (happinessAccum: number): AdultVariant => {
  for (const { variant, minHappiness } of ADULT_VARIANT_THRESHOLDS) {
    if (happinessAccum >= minHappiness) return variant;
  }
  return 'C';
};

/**
 * Met à jour le bonheur cumulé (moyenne mobile exponentielle), sur `ticks`
 * itérations équivalentes — robuste au rattrapage offline.
 */
export const accumulateHappiness = (
  current: number,
  happinessNow: number,
  ticks: number,
): number => {
  let acc = current;
  const n = Math.max(1, Math.min(2000, Math.round(ticks)));
  for (let i = 0; i < n; i += 1) {
    acc = acc + (happinessNow - acc) * HAPPINESS_ACCUM_ALPHA;
  }
  return acc;
};

/**
 * Fait progresser le stade de vie selon le temps écoulé depuis `stageSince`.
 * Gère plusieurs transitions d'affilée (utile au rattrapage offline).
 * Retourne le personnage (potentiellement) faisant évoluer stage/variant.
 */
export const advanceStage = (creature: Creature, now: number): Creature => {
  let { stage, stageSince, adultVariant } = creature;

  // Tant qu'un stade a une durée et qu'elle est dépassée, on avance.
  for (;;) {
    if (stage === 'adult') break;
    const duration = STAGE_DURATIONS_MS[stage];
    if (now - stageSince < duration) break;

    const upcoming = nextStage(stage);
    if (!upcoming) break;
    stageSince += duration;
    stage = upcoming;

    if (stage === 'adult' && adultVariant === null) {
      adultVariant = pickAdultVariant(creature.happinessAccum);
    }
  }

  if (
    stage === creature.stage &&
    stageSince === creature.stageSince &&
    adultVariant === creature.adultVariant
  ) {
    return creature;
  }
  return { ...creature, stage, stageSince, adultVariant };
};
