/** Types des événements de date spéciaux. */

export type SpecialEventKind = 'christmas' | 'valentine' | 'anniversary';

export interface SpecialEvent {
  kind: SpecialEventKind;
  /** Clé unique du jour : `${kind}:${YYYY-MM-DD}` (acquittement). */
  id: string;
  title: string;
  message: string;
  emoji: string;
}
