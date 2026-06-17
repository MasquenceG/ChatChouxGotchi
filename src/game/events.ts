/**
 * Détection pure des événements de date spéciaux.
 * La date est injectée pour rester déterministe et débogable.
 */

import type { SpecialEvent } from '@/types/events';
import type { GameState } from '@/types/game';

/** Formate une date locale en 'YYYY-MM-DD'. */
const ymd = (d: Date): string => {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

/** Formate une date locale en 'MM-DD'. */
export const monthDay = (d: Date): string => {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${m}-${day}`;
};

/**
 * Renvoie l'événement de date actif (non encore acquitté), ou null.
 * Priorité : anniversaire du couple > Saint-Valentin > Noël.
 */
export const detectEvent = (
  state: GameState,
  now: Date = new Date(),
): SpecialEvent | null => {
  const md = monthDay(now);
  const dateKey = ymd(now);

  const candidates: SpecialEvent[] = [];

  if (state.coupleEstablished && state.coupleAnniversary === md) {
    candidates.push({
      kind: 'anniversary',
      id: `anniversary:${dateKey}`,
      title: 'Joyeux anniversaire de couple !',
      message:
        'Cela fait un an que Choupisson et ChatChoux sont ensemble. Quelle belle histoire ! 💑',
      emoji: '🎉',
    });
  }
  if (md === '02-14') {
    candidates.push({
      kind: 'valentine',
      id: `valentine:${dateKey}`,
      title: 'Joyeuse Saint-Valentin !',
      message: 'Jour des amoureux : couvre Choupisson et ChatChoux de tendresse. 💘',
      emoji: '💘',
    });
  }
  if (md === '12-25') {
    candidates.push({
      kind: 'christmas',
      id: `christmas:${dateKey}`,
      title: 'Joyeux Noël !',
      message: 'C’est Noël chez les amoureux ! 🎄 Un petit cadeau pour le couple.',
      emoji: '🎄',
    });
  }

  const next = candidates.find((e) => !state.acknowledgedEvents.includes(e.id));
  return next ?? null;
};
