import { useMemo } from 'react';
import { detectEvent } from '@/game/events';
import { useGame } from '@/hooks/useGame';
import type { SpecialEvent } from '@/types/events';

/**
 * Événement de date actif (non acquitté), recalculé à chaque changement d'état.
 * La date du système sert de référence ; l'acquittement empêche les répétitions.
 */
export function useSpecialEvent(): SpecialEvent | null {
  const { state } = useGame();
  return useMemo(() => detectEvent(state), [state]);
}
