/** Action creators typés pour le reducer. */

import type {
  ActionTarget,
  CreatureId,
  GameActionType,
  GameDispatchAction,
  GameState,
} from '@/types/game';

export const doAction = (
  action: GameActionType,
  target: ActionTarget,
  now: number = Date.now(),
): GameDispatchAction => ({ type: 'ACTION', action, target, now });

export const tick = (now: number = Date.now()): GameDispatchAction => ({
  type: 'TICK',
  now,
});

export const finishMinigame = (
  reward: { happiness: number; love: number; currency: number },
  now: number = Date.now(),
): GameDispatchAction => ({ type: 'FINISH_MINIGAME', reward, now });

export const reset = (): GameDispatchAction => ({ type: 'RESET' });

export const hydrate = (state: GameState): GameDispatchAction => ({
  type: 'HYDRATE',
  state,
});

/** Helpers d'intention pour l'UI (lisibilité). */
export const feedMeal = (who: CreatureId, now?: number) =>
  doAction('feedMeal', who, now);
export const feedTreat = (who: CreatureId, now?: number) =>
  doAction('feedTreat', who, now);
export const toggleSleep = (who: CreatureId, now?: number) =>
  doAction('sleep', who, now);
export const play = (who: CreatureId, now?: number) => doAction('play', who, now);
export const clean = (who: CreatureId, now?: number) => doAction('clean', who, now);
export const heal = (who: CreatureId, now?: number) => doAction('heal', who, now);
export const praise = (who: CreatureId, now?: number) =>
  doAction('praise', who, now);
export const comfort = (who: CreatureId, now?: number) =>
  doAction('comfort', who, now);
export const goToESIGELEC = (who: CreatureId, now?: number) =>
  doAction('goToESIGELEC', who, now);
export const playStardew = (who: CreatureId, now?: number) =>
  doAction('playStardew', who, now);
export const tickle = (now?: number) => doAction('tickle', 'couple', now);
export const cuddle = (now?: number) => doAction('cuddle', 'couple', now);
export const playTogether = (now?: number) =>
  doAction('playTogether', 'couple', now);
export const goToRestaurant = (now?: number) =>
  doAction('goToRestaurant', 'couple', now);
export const goOnDate = (now?: number) => doAction('goOnDate', 'couple', now);
export const watchMovie = (now?: number) => doAction('watchMovie', 'couple', now);

export const ackLoveMaxed = (): GameDispatchAction => ({ type: 'ACK_LOVE_MAXED' });

export const ackEvent = (id: string, now: number = Date.now()): GameDispatchAction => ({
  type: 'ACK_EVENT',
  id,
  now,
});
