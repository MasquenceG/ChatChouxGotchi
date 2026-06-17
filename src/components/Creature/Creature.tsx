import { CreatureSprite } from '@/assets/creatures/CreatureSprite';
import { CareActions } from '@/components/CareActions/CareActions';
import { StatBar } from '@/components/StatBar/StatBar';
import { useCreatureStats } from '@/hooks/useCreatureStats';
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
  const { creature, mood, bars, needsAttention, isDirty, isSick, isGrumpy } =
    useCreatureStats(id);

  const isEgg = creature.stage === 'egg';

  return (
    <section
      className="creature"
      data-mood={mood}
      data-stage={creature.stage}
      data-grumpy={isGrumpy || undefined}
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
          {isGrumpy && (
            <span className="creature__ailment" title="Grognon">
              😤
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
        <>
          {isGrumpy && (
            <p className="creature__note">
              {creature.name} boude un peu… réconforte-le 🤗
            </p>
          )}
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
          <CareActions id={id} />
        </>
      )}
    </section>
  );
}
