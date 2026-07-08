import { CreatureSprite } from '@/assets/creatures/CreatureSprite';
import { CareActions } from '@/components/CareActions/CareActions';
import { StatBar } from '@/components/StatBar/StatBar';
import { VacationScreen } from '@/components/VacationScreen/VacationScreen';
import { useCreatureStats } from '@/hooks/useCreatureStats';
import type { CreatureId, LifeStage } from '@/types/game';

interface CreatureCardProps {
  id: CreatureId;
}

const STAGE_LABEL: Record<LifeStage, string> = {
  egg: 'Œuf',
  baby: 'Bébé',
  child: 'Jeune',
  student: 'Étudiant ESIGELEC',
  adult: 'Adulte',
};

/** Carte d'un personnage : avatar SVG animé, ses barres de stats, ses actions perso. */
export function CreatureCard({ id }: CreatureCardProps): JSX.Element {
  const {
    creature,
    mood,
    bars,
    needsAttention,
    isDirty,
    isSick,
    isGrumpy,
    isDepressed,
    onVacation,
  } = useCreatureStats(id);

  const isEgg = creature.stage === 'egg';

  // Parti se ressourcer : on remplace toute la carte par l'écran vacances.
  if (onVacation) {
    return (
      <section className="creature" data-vacation aria-label={creature.name}>
        <VacationScreen id={id} name={creature.name} />
      </section>
    );
  }

  return (
    <section
      className="creature"
      data-mood={mood}
      data-stage={creature.stage}
      data-grumpy={isGrumpy || undefined}
      data-depressed={isDepressed || undefined}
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
          {isDepressed && (
            <span className="creature__ailment" title="Triste">
              😢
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
          {creature.stage === 'student' && (
            <p className="creature__hatching">
              {creature.studentUnlocked
                ? `✨ Diplôme en vue ! ${creature.name} va bientôt devenir adulte…`
                : '🎓 En pleine école d'ingé ! Va à l'ESIGELEC ou joue à Stardew pour évoluer.'}
            </p>
          )}
          {isDepressed ? (
            <p className="creature__note">
              {creature.name} a le moral en berne… entoure-le de soins 💗
            </p>
          ) : (
            isGrumpy && (
              <p className="creature__note">
                {creature.name} boude un peu… réconforte-le 🤗
              </p>
            )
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
