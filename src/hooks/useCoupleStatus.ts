import { useMemo } from 'react';
import { coupleStatus } from '@/game/selectors';
import { useGame } from '@/hooks/useGame';
import type { CoupleStatus } from '@/types/game';

export interface CoupleView {
  status: CoupleStatus;
  established: boolean;
  love: number;
  /** L'amour est au maximum et l'événement n'a pas encore été acquitté. */
  loveMaxed: boolean;
}

/** Vue dérivée de l'état du couple (statut, verrou, événement max). */
export function useCoupleStatus(): CoupleView {
  const { state } = useGame();
  return useMemo<CoupleView>(
    () => ({
      status: coupleStatus(state),
      established: state.coupleEstablished,
      love: state.love,
      loveMaxed: state.coupleEstablished && state.love >= 100 && !state.loveMaxedAck,
    }),
    [state],
  );
}
