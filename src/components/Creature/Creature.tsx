import { CreatureSprite } from '@/assets/creatures/CreatureSprite';
import { StatBar } from '@/components/StatBar/StatBar';
import { useCreatureStats } from '@/hooks/useCreatureStats';
import { useGame } from '@/hooks/useGame';
import type { CreatureId, LifeStage } from '@/types/game';

interface CreatureCardProps {
  id: CreatureId;
}

const STAGE_LABEL: Record<LifeStage, string> = {
  egg: 'Œuf',
  baby: 'Bébé',
  child: 'Jeune',
  adult: 'Adulte',
};

/** Carte d'un personnage : avatar SVG animé, ses barres de stats, ses actions perso. */
export function CreatureCard({ id }: CreatureCardProps): JSX.Element {
  const { creature, mood, bars, needsAttention, isDirty, isSick } =
    useCreatureStats(id);
  const { feed, play, toggleSleep, clean, heal } = useGame();

  const isEgg = creature.stage === 'egg';

  return (
    <section
      className="creature"
      data-mood={mood}
      data-stage={creature.stage}
      data-attention={needsAttention || undefined}
      aria-label={creature.name}
    >
      <div className="creature__avatar">
        <CreatureSprite
          id={id}
          stage={creature.stage}
          variant={creature.adultVariant}
          mood={mood}
          className="creature__svg"
        />
        {needsAttention && (
          <span className="creature__alert" aria-hidden="true">
            ❗
          </span>
        )}
        <div className="creature__ailments" aria-hidden="true">
          {isDirty && (
            <span className="creature__ailment" title="Sale">
              💩
            </span>
          )}
          {isSick && (
            <span className="creature__ailment" title="Malade">
              🤒
            </span>
          )}
        </div>
      </div>

      <h2 className="creature__name">
        {creature.emoji} {creature.name}
        <span className="creature__stage">{STAGE_LABEL[creature.stage]}</span>
      </h2>

      {isEgg ? (
        <p className="creature__hatching">🥚 L'œuf va bientôt éclore…</p>
      ) : (
        <div className="creature__stats">
          {bars.map((bar) => (
            <StatBar
              key={bar.key}
              statKey={bar.key}
              label={bar.label}
              value={bar.value}
            />
          ))}
        </div>
      )}

      {!isEgg && (
      <div className="creature__actions">
        <button
          type="button"
          className="btn btn--feed"
          onClick={() => feed(id)}
          disabled={creature.asleep}
        >
          🍎 Nourrir
        </button>
        <button
          type="button"
          className="btn btn--play"
          onClick={() => play(id)}
          disabled={creature.asleep}
        >
          🎾 Jouer
        </button>
        <button
          type="button"
          className="btn btn--sleep"
          onClick={() => toggleSleep(id)}
        >
          {creature.asleep ? '☀️ Réveiller' : '😴 Dormir'}
        </button>
        {isDirty && (
          <button
            type="button"
            className="btn btn--clean"
            onClick={() => clean(id)}
            disabled={creature.asleep}
          >
            🧼 Nettoyer
          </button>
        )}
        {isSick && (
          <button
            type="button"
            className="btn btn--heal"
            onClick={() => heal(id)}
            disabled={creature.asleep}
          >
            💊 Soigner
          </button>
        )}
      </div>
      )}
    </section>
  );
}
