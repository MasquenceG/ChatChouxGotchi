import { useState } from 'react';

import { Modal } from '@/components/Modal/Modal';
import { GuessDirection } from '@/components/minigames/GuessDirection';
import { MemoryMatch } from '@/components/minigames/MemoryMatch';
import { computeReward, MINIGAMES } from '@/game/minigames';
import { useGame } from '@/hooks/useGame';
import type {
  MinigameKind,
  MinigameProps,
  MinigameResult,
  MinigameReward,
} from '@/types/minigame';

interface MinigameHostProps {
  kind: MinigameKind;
  onClose: () => void;
}

const GAMES: Record<MinigameKind, (p: MinigameProps) => JSX.Element> = {
  guessDirection: GuessDirection,
  memoryMatch: MemoryMatch,
};

/**
 * Monte un mini-jeu dans une modale, calcule la récompense à la fin, l'applique
 * au state, puis affiche l'écran de résultat. UI générique réutilisable.
 */
export function MinigameHost({ kind, onClose }: MinigameHostProps): JSX.Element {
  const { applyMinigameReward } = useGame();
  const [reward, setReward] = useState<MinigameReward | null>(null);
  const [result, setResult] = useState<MinigameResult | null>(null);

  const meta = MINIGAMES[kind];
  const Game = GAMES[kind];

  const handleFinish = (res: MinigameResult) => {
    // Le verrou « amour réservé au couple établi » arrive à l'étape 6 ; ici on
    // récompense l'amour sans condition.
    const r = computeReward(res, true);
    applyMinigameReward(r);
    setResult(res);
    setReward(r);
  };

  return (
    <Modal title={`${meta.emoji} ${meta.title}`} onClose={onClose}>
      {reward && result ? (
        <div className="minigame__result">
          <p className="minigame__result-score">
            Score : {result.score}/{result.maxScore} 🎉
          </p>
          <ul className="minigame__rewards">
            <li>😊 Bonheur +{reward.happiness}</li>
            {reward.love > 0 && <li>💗 Amour +{reward.love}</li>}
            <li>🪙 Pièces +{reward.currency}</li>
          </ul>
          <button type="button" className="btn btn--cuddle" onClick={onClose}>
            Génial !
          </button>
        </div>
      ) : (
        <Game creatures={['hedgehog', 'owl']} onFinish={handleFinish} />
      )}
    </Modal>
  );
}
