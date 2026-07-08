import { useCreatureStats } from '@/hooks/useCreatureStats';
import { useGame } from '@/hooks/useGame';
import { useNow } from '@/hooks/useNow';
import type { CreatureId, GameActionType } from '@/types/game';

interface CareActionsProps {
  id: CreatureId;
}

/** Bouton de soin avec cooldown affiché. */
function CareButton({
  action,
  label,
  className,
  onClick,
  disabled,
}: {
  action?: GameActionType;
  label: string;
  className: string;
  onClick: () => void;
  disabled?: boolean;
}): JSX.Element {
  const { cooldownLeft } = useGame();
  useNow();
  const left = action ? cooldownLeft(action) : 0;
  const blocked = (disabled ?? false) || left > 0;

  return (
    <button type="button" className={`btn ${className}`} onClick={onClick} disabled={blocked}>
      {label}
      {left > 0 && <span className="btn__cooldown">{Math.ceil(left / 1000)}s</span>}
    </button>
  );
}

/**
 * Regroupe toutes les actions de soin individuelles d'un personnage :
 * repas, friandise, jeu, sommeil, et les actions conditionnelles
 * (nettoyer, soigner, réconforter, actions étudiantes).
 */
export function CareActions({ id }: CareActionsProps): JSX.Element {
  const { creature, isDirty, isSick, isGrumpy } = useCreatureStats(id);
  const {
    feedMeal,
    feedTreat,
    play,
    toggleSleep,
    clean,
    heal,
    praise,
    comfort,
    goToESIGELEC,
    playStardew,
  } = useGame();

  const asleep = creature.asleep;

  return (
    <div className="creature__actions">
      <CareButton
        label="🍚 Repas"
        className="btn--feed"
        onClick={() => feedMeal(id)}
        disabled={asleep}
      />
      <CareButton
        action="feedTreat"
        label="🍬 Friandise"
        className="btn--treat"
        onClick={() => feedTreat(id)}
        disabled={asleep}
      />
      <CareButton
        label="🎾 Jouer"
        className="btn--play"
        onClick={() => play(id)}
        disabled={asleep}
      />
      <CareButton
        action="praise"
        label="👏 Féliciter"
        className="btn--praise"
        onClick={() => praise(id)}
        disabled={asleep}
      />
      <CareButton
        label={asleep ? '☀️ Réveiller' : '😴 Dormir'}
        className="btn--sleep"
        onClick={() => toggleSleep(id)}
      />
      {isDirty && (
        <CareButton
          label="🧼 Nettoyer"
          className="btn--clean"
          onClick={() => clean(id)}
          disabled={asleep}
        />
      )}
      {isSick && (
        <CareButton
          label="💊 Soigner"
          className="btn--heal"
          onClick={() => heal(id)}
          disabled={asleep}
        />
      )}
      {isGrumpy && (
        <CareButton
          label="🤗 Réconforter"
          className="btn--comfort"
          onClick={() => comfort(id)}
          disabled={asleep}
        />
      )}
      {creature.stage === 'student' && !creature.studentUnlocked && (
        <>
          <CareButton
            action="goToESIGELEC"
            label="🏫 Aller à l'ESIGELEC"
            className="btn--study"
            onClick={() => goToESIGELEC(id)}
            disabled={asleep}
          />
          <CareButton
            action="playStardew"
            label="🌱 Jouer à Stardew"
            className="btn--stardew"
            onClick={() => playStardew(id)}
            disabled={asleep}
          />
        </>
      )}
    </div>
  );
}
