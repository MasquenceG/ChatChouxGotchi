import { useState } from 'react';
import type { MinigameProps } from '@/types/minigame';

const ROUNDS = 5;

/**
 * Mini-jeu « gauche ou droite » : à chaque manche, le cœur part d'un côté
 * tiré au hasard ; le joueur devine. Score = bonnes réponses sur 5 manches.
 */
export function GuessDirection({ onFinish }: MinigameProps): JSX.Element {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'win' | 'lose' | null>(null);

  const guess = (dir: 'left' | 'right') => {
    if (feedback) return;
    const actual = Math.random() < 0.5 ? 'left' : 'right';
    const correct = dir === actual;
    const nextScore = correct ? score + 1 : score;
    setScore(nextScore);
    setFeedback(correct ? 'win' : 'lose');

    window.setTimeout(() => {
      const nextRound = round + 1;
      if (nextRound >= ROUNDS) {
        onFinish({ kind: 'guessDirection', score: nextScore, maxScore: ROUNDS });
      } else {
        setRound(nextRound);
        setFeedback(null);
      }
    }, 650);
  };

  return (
    <div className="minigame minigame--guess">
      <p className="minigame__progress">
        Manche {round + 1}/{ROUNDS} — Score : {score}
      </p>
      <div className="minigame__stage" data-feedback={feedback ?? undefined}>
        <span className="minigame__guess-heart">
          {feedback === 'win' ? '💖' : feedback === 'lose' ? '💔' : '💗'}
        </span>
      </div>
      <p className="minigame__hint">De quel côté file le cœur ?</p>
      <div className="minigame__choices">
        <button
          type="button"
          className="btn btn--play"
          onClick={() => guess('left')}
          disabled={feedback !== null}
        >
          ⬅️ Gauche
        </button>
        <button
          type="button"
          className="btn btn--play"
          onClick={() => guess('right')}
          disabled={feedback !== null}
        >
          Droite ➡️
        </button>
      </div>
    </div>
  );
}
