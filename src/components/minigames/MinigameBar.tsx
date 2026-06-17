import { useState } from 'react';

import { MinigameHost } from '@/components/minigames/MinigameHost';
import { MINIGAME_LIST } from '@/game/minigames';
import type { MinigameKind } from '@/types/minigame';

/** Barre de lancement des mini-jeux + montage de la modale active. */
export function MinigameBar(): JSX.Element {
  const [active, setActive] = useState<MinigameKind | null>(null);

  return (
    <section className="minigame-bar" aria-label="Mini-jeux">
      <h2 className="minigame-bar__title">🎮 Mini-jeux</h2>
      <div className="minigame-bar__list">
        {MINIGAME_LIST.map((m) => (
          <button
            key={m.kind}
            type="button"
            className="btn btn--minigame"
            onClick={() => setActive(m.kind)}
            title={m.description}
          >
            {m.emoji} {m.title}
          </button>
        ))}
      </div>

      {active && (
        <MinigameHost kind={active} onClose={() => setActive(null)} />
      )}
    </section>
  );
}
