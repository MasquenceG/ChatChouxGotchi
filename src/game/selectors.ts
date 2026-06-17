/** Sélecteurs dérivés purs (mémoïsables côté hooks). */

import { COUPLE_STATUS_THRESHOLDS } from '@/game/config';
import type { CoupleStatus, GameState } from '@/types/game';

/** Les deux personnages sont-ils adultes ? */
export const bothAdult = (state: GameState): boolean =>
  state.hedgehog.stage === 'adult' && state.owl.stage === 'adult';

/** Un personnage est-il négligé (bonheur critique) ? */
export const someoneNeglected = (state: GameState): boolean =>
  state.hedgehog.stats.happiness <= 20 || state.owl.stats.happiness <= 20;

/** Statut de complicité du couple, ou 'locked' tant que non établi. */
export const coupleStatus = (state: GameState): CoupleStatus => {
  if (!state.coupleEstablished) return 'locked';
  if (state.love >= COUPLE_STATUS_THRESHOLDS.inseparable) return 'inseparable';
  if (state.love >= COUPLE_STATUS_THRESHOLDS.close) return 'close';
  return 'distant';
};
