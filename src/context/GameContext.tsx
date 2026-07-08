import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { SAVE_VERSION, STORAGE_KEY, TICK_INTERVAL_MS } from '@/game/config';
import * as A from '@/game/actions';
import { createInitialState, gameReducer } from '@/game/reducer';
import { useGameLoop } from '@/hooks/useGameLoop';
import type {
  ActionTarget,
  CreatureId,
  GameActionType,
  GameState,
} from '@/types/game';

/** Charge la sauvegarde depuis localStorage, en validant la version. */
function loadState(): GameState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (parsed.version !== SAVE_VERSION) return createInitialState();
    // Rattrapage du temps écoulé depuis la dernière session.
    return gameReducer(parsed as GameState, A.hydrate(parsed as GameState));
  } catch {
    return createInitialState();
  }
}

export interface GameContextValue {
  state: GameState;
  feedMeal: (who: CreatureId) => void;
  feedTreat: (who: CreatureId) => void;
  toggleSleep: (who: CreatureId) => void;
  play: (who: CreatureId) => void;
  clean: (who: CreatureId) => void;
  heal: (who: CreatureId) => void;
  praise: (who: CreatureId) => void;
  comfort: (who: CreatureId) => void;
  goToESIGELEC: (who: CreatureId) => void;
  playStardew: (who: CreatureId) => void;
  tickle: () => void;
  cuddle: () => void;
  playTogether: () => void;
  goToRestaurant: () => void;
  goOnDate: () => void;
  watchMovie: () => void;
  ackLoveMaxed: () => void;
  ackEvent: (id: string) => void;
  /** Applique la récompense d'un mini-jeu (bonheur/amour/monnaie). */
  applyMinigameReward: (reward: {
    happiness: number;
    love: number;
    currency: number;
  }) => void;
  reset: () => void;
  /** Cooldown restant (ms) pour une action, 0 si dispo. */
  cooldownLeft: (action: GameActionType) => number;
  isCoupleActive: (target: ActionTarget) => boolean;
}

export const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }): JSX.Element {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadState);

  // Persistance à chaque changement d'état.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota / mode privé */
    }
  }, [state]);

  const onTick = useCallback(() => dispatch(A.tick()), []);
  useGameLoop(onTick, TICK_INTERVAL_MS);

  const value = useMemo<GameContextValue>(
    () => ({
      state,
      feedMeal: (who) => dispatch(A.feedMeal(who)),
      feedTreat: (who) => dispatch(A.feedTreat(who)),
      toggleSleep: (who) => dispatch(A.toggleSleep(who)),
      play: (who) => dispatch(A.play(who)),
      clean: (who) => dispatch(A.clean(who)),
      heal: (who) => dispatch(A.heal(who)),
      praise: (who) => dispatch(A.praise(who)),
      comfort: (who) => dispatch(A.comfort(who)),
      goToESIGELEC: (who) => dispatch(A.goToESIGELEC(who)),
      playStardew: (who) => dispatch(A.playStardew(who)),
      tickle: () => dispatch(A.tickle()),
      cuddle: () => dispatch(A.cuddle()),
      playTogether: () => dispatch(A.playTogether()),
      goToRestaurant: () => dispatch(A.goToRestaurant()),
      goOnDate: () => dispatch(A.goOnDate()),
      watchMovie: () => dispatch(A.watchMovie()),
      ackLoveMaxed: () => dispatch(A.ackLoveMaxed()),
      ackEvent: (id) => dispatch(A.ackEvent(id)),
      applyMinigameReward: (reward) => dispatch(A.finishMinigame(reward)),
      reset: () => dispatch(A.reset()),
      cooldownLeft: (action) =>
        Math.max(0, (state.cooldowns[action] ?? 0) - Date.now()),
      isCoupleActive: (target) => target === 'couple',
    }),
    [state],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
