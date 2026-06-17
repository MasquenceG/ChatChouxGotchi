/**
 * Logique pure des maux passagers (saleté & maladie).
 * Le hasard est injecté (`rng`) pour rester déterministe et débogable.
 */

import {
  DIRT_APPEAR_PER_SECOND,
  SICK_APPEAR_PER_SECOND,
  SICK_DOSES_REQUIRED,
  SICK_HEALTH_THRESHOLD,
  SICK_LOW_HEALTH_MULTIPLIER,
} from '@/game/config';
import type { Ailment, Creature, Rng } from '@/types/game';

/** Ailment de départ : ni sale, ni malade. */
export const freshAilment = (): Ailment => ({ dirty: false, sickDosesLeft: 0 });

/**
 * Convertit une probabilité « par seconde » en probabilité sur `seconds`
 * secondes : p_total = 1 - (1 - p)^seconds. Robuste aux gros sauts offline.
 */
const chanceOver = (perSecond: number, seconds: number): number =>
  1 - Math.pow(1 - perSecond, seconds);

/**
 * Fait éventuellement apparaître saleté/maladie sur un personnage, selon le
 * temps écoulé et la santé courante. Ne retire jamais un mal (ça, c'est le rôle
 * des actions clean/heal). Retourne l'ailment (potentiellement) mis à jour.
 */
export const rollAilments = (
  creature: Creature,
  seconds: number,
  rng: Rng,
): Ailment => {
  let { dirty, sickDosesLeft } = creature.ailment;

  // Un personnage endormi ne se salit pas et ne tombe pas malade.
  if (creature.asleep || seconds <= 0) {
    return creature.ailment;
  }

  if (!dirty && rng() < chanceOver(DIRT_APPEAR_PER_SECOND, seconds)) {
    dirty = true;
  }

  if (sickDosesLeft <= 0) {
    const lowHealth = creature.stats.health <= SICK_HEALTH_THRESHOLD;
    const perSecond =
      SICK_APPEAR_PER_SECOND * (lowHealth ? SICK_LOW_HEALTH_MULTIPLIER : 1);
    if (rng() < chanceOver(perSecond, seconds)) {
      sickDosesLeft = SICK_DOSES_REQUIRED;
    }
  }

  if (dirty === creature.ailment.dirty && sickDosesLeft === creature.ailment.sickDosesLeft) {
    return creature.ailment; // pas de changement → conserve la référence
  }
  return { dirty, sickDosesLeft };
};

export const isSick = (creature: Creature): boolean =>
  creature.ailment.sickDosesLeft > 0;
