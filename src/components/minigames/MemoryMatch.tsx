import { useMemo, useState } from 'react';
import type { MinigameProps } from '@/types/minigame';

/** Symboles des paires (sprites des persos + clins d'œil au couple). */
const SYMBOLS = ['🦔', '🦉', '💞', '🌸'];
const PAIRS = SYMBOLS.length;

interface Card {
  id: number;
  symbol: string;
  flipped: boolean;
  matched: boolean;
}

function shuffleDeck(): Card[] {
  const deck = [...SYMBOLS, ...SYMBOLS].map((symbol, id) => ({
    id,
    symbol,
    flipped: false,
    matched: false,
  }));
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j]!, deck[i]!];
  }
  return deck;
}

/**
 * Memory : retrouve les paires. Score = paires trouvées (max = PAIRS).
 * Verrouille le plateau pendant la comparaison de deux cartes.
 */
export function MemoryMatch({ onFinish }: MinigameProps): JSX.Element {
  const [cards, setCards] = useState<Card[]>(() => shuffleDeck());
  const [picked, setPicked] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);

  const matchedCount = useMemo(
    () => cards.filter((c) => c.matched).length / 2,
    [cards],
  );

  const flip = (id: number) => {
    if (locked) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;

    const nextCards = cards.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    const nextPicked = [...picked, id];
    setCards(nextCards);
    setPicked(nextPicked);

    if (nextPicked.length < 2) return;

    setLocked(true);
    const [a, b] = nextPicked;
    const ca = nextCards.find((c) => c.id === a)!;
    const cb = nextCards.find((c) => c.id === b)!;
    const isMatch = ca.symbol === cb.symbol;

    window.setTimeout(() => {
      const resolved = nextCards.map((c) => {
        if (c.id === a || c.id === b) {
          return isMatch
            ? { ...c, matched: true }
            : { ...c, flipped: false };
        }
        return c;
      });
      setCards(resolved);
      setPicked([]);
      setLocked(false);

      const found = resolved.filter((c) => c.matched).length / 2;
      if (found === PAIRS) {
        onFinish({ kind: 'memoryMatch', score: found, maxScore: PAIRS });
      }
    }, 700);
  };

  return (
    <div className="minigame minigame--memory">
      <p className="minigame__progress">
        Paires : {matchedCount}/{PAIRS}
      </p>
      <div className="memory-grid">
        {cards.map((c) => (
          <button
            key={c.id}
            type="button"
            className="memory-card"
            data-up={c.flipped || c.matched || undefined}
            data-matched={c.matched || undefined}
            onClick={() => flip(c.id)}
            disabled={locked || c.matched}
            aria-label={c.flipped || c.matched ? c.symbol : 'Carte cachée'}
          >
            <span className="memory-card__face">
              {c.flipped || c.matched ? c.symbol : '❓'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
