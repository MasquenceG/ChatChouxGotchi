import { useMemo } from 'react';
import { useGame } from '@/hooks/useGame';
import type { Creature, CreatureId, StatKey } from '@/types/game';

/** Humeur dérivée, utilisée pour l'expression du visage SVG. */
export type Mood = 'happy' | 'neutral' | 'sad' | 'asleep';

export interface CreatureView {
  creature: Creature;
  mood: Mood;
  /** Liste ordonnée des stats pour l'affichage des barres. */
  bars: { key: StatKey; value: number; label: string }[];
  /** Le personnage réclame-t-il de l'attention (stat critique ou mal) ? */
  needsAttention: boolean;
  /** Une saleté est-elle présente ? */
  isDirty: boolean;
  /** Le personnage est-il malade ? */
  isSick: boolean;
  /** Le personnage est-il grognon (négligé trop longtemps) ? */
  isGrumpy: boolean;
}

const STAT_LABELS: Record<StatKey, string> = {
  hunger: 'Faim',
  energy: 'Énergie',
  happiness: 'Bonheur',
  health: 'Santé',
};

const CRITICAL_THRESHOLD = 25;

function deriveMood(creature: Creature): Mood {
  if (creature.asleep) return 'asleep';
  const avg =
    (creature.stats.hunger +
      creature.stats.energy +
      creature.stats.happiness +
      creature.stats.health) /
    4;
  if (avg >= 60) return 'happy';
  if (avg >= 35) return 'neutral';
  return 'sad';
}

/**
 * Vue dérivée d'un personnage : humeur, barres formatées, alertes.
 * Logique de présentation isolée du state brut.
 */
export function useCreatureStats(id: CreatureId): CreatureView {
  const { state } = useGame();
  const creature = state[id];

  return useMemo<CreatureView>(() => {
    const bars = (Object.keys(STAT_LABELS) as StatKey[]).map((key) => ({
      key,
      value: creature.stats[key],
      label: STAT_LABELS[key],
    }));

    const isDirty = creature.ailment.dirty;
    const isSick = creature.ailment.sickDosesLeft > 0;
    const isGrumpy = creature.grumpy;

    const needsAttention =
      !creature.asleep &&
      (isDirty ||
        isSick ||
        isGrumpy ||
        bars.some((b) => b.value <= CRITICAL_THRESHOLD));

    return {
      creature,
      mood: deriveMood(creature),
      bars,
      needsAttention,
      isDirty,
      isSick,
      isGrumpy,
    };
  }, [creature]);
}
