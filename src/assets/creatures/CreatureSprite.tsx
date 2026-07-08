import type { CreatureSvgProps } from './creatureSvg';
import { Egg } from './stages/Egg';
import {
  HedgehogAdultA,
  HedgehogAdultB,
  HedgehogAdultC,
  HedgehogBaby,
  HedgehogChild,
} from './stages/HedgehogStages';
import {
  OwlAdultA,
  OwlAdultB,
  OwlAdultC,
  OwlBaby,
  OwlChild,
} from './stages/OwlStages';
import { HedgehogStudent, OwlStudent } from './stages/StudentStages';
import type { AdultVariant, CreatureId, LifeStage } from '@/types/game';

interface CreatureSpriteProps extends CreatureSvgProps {
  id: CreatureId;
  stage: LifeStage;
  variant: AdultVariant | null;
}

type Comp = (p: CreatureSvgProps) => JSX.Element;

const ADULT: Record<CreatureId, Record<AdultVariant, Comp>> = {
  hedgehog: { A: HedgehogAdultA, B: HedgehogAdultB, C: HedgehogAdultC },
  owl: { A: OwlAdultA, B: OwlAdultB, C: OwlAdultC },
};

const BABY: Record<CreatureId, Comp> = { hedgehog: HedgehogBaby, owl: OwlBaby };
const CHILD: Record<CreatureId, Comp> = { hedgehog: HedgehogChild, owl: OwlChild };
const STUDENT: Record<CreatureId, Comp> = { hedgehog: HedgehogStudent, owl: OwlStudent };

/**
 * Sélectionne le bon SVG selon (personnage, stade, variante adulte) et lui
 * transmet l'humeur + la classe. Point d'extension unique pour le rendu.
 */
export function CreatureSprite({
  id,
  stage,
  variant,
  mood,
  className,
}: CreatureSpriteProps): JSX.Element {
  const props: CreatureSvgProps = { mood, className };

  switch (stage) {
    case 'egg':
      return <Egg {...props} />;
    case 'baby':
      return BABY[id](props);
    case 'child':
      return CHILD[id](props);
    case 'student':
      return STUDENT[id](props);
    case 'adult':
      return ADULT[id][variant ?? 'B'](props);
    default:
      return <Egg {...props} />;
  }
}
