import { useGame } from '@/hooks/useGame';
import { useSpecialEvent } from '@/hooks/useSpecialEvent';

/** Bandeau doux affichant l'événement de date actif, avec bonus à l'acquittement. */
export function EventBanner(): JSX.Element | null {
  const event = useSpecialEvent();
  const { ackEvent } = useGame();

  if (!event) return null;

  return (
    <div className="event-banner" role="status" data-kind={event.kind}>
      <span className="event-banner__emoji" aria-hidden="true">
        {event.emoji}
      </span>
      <div className="event-banner__text">
        <strong className="event-banner__title">{event.title}</strong>
        <p className="event-banner__message">{event.message}</p>
      </div>
      <button
        type="button"
        className="btn btn--cuddle"
        onClick={() => ackEvent(event.id)}
      >
        🎁 Fêter
      </button>
    </div>
  );
}
