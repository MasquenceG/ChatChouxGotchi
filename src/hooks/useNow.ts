import { useEffect, useState } from 'react';

/** Renvoie Date.now() rafraîchi à `intervalMs`. Utile pour les cooldowns affichés. */
export function useNow(intervalMs = 500): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}
