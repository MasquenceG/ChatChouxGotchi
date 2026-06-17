import { useGame } from '@/hooks/useGame';
import type { CreatureId } from '@/types/game';

interface VacationScreenProps {
  id: CreatureId;
  name: string;
}

/**
 * Affiché à la place de la carte quand un personnage est parti se ressourcer
 * (négligence extrême). Bienveillant : on peut le rappeler avec un câlin.
 */
export function VacationScreen({ id, name }: VacationScreenProps): JSX.Element {
  const { comfort } = useGame();

  return (
    <section className="vacation" aria-label={`${name} est en vacances`}>
      <div className="vacation__emoji" aria-hidden="true">
        🏝️
      </div>
      <p className="vacation__text">
        {name} avait besoin d'air et est parti·e se ressourcer un moment.
        Un petit câlin pour lui dire que tu penses à lui ?
      </p>
      <button type="button" className="btn btn--comfort" onClick={() => comfort(id)}>
        🤗 Le rappeler tendrement
      </button>
    </section>
  );
}
