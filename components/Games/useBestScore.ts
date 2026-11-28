"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** A game's best score, kept in localStorage. Higher is better. */
export function useBestScore(game: string) {
  const key = `game-best:${game}`;
  const [best, setBest] = useState<number | null>(null);
  const bestRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(key));
      if (Number.isFinite(saved) && saved > 0) {
        bestRef.current = saved;
        setBest(saved);
      }
    } catch {
      // Storage unavailable: the best score just isn't remembered.
    }
  }, [key]);

  /** Record a finished game's score; returns true for a new best. */
  const submit = useCallback(
    (score: number) => {
      if (bestRef.current !== null && score <= bestRef.current) return false;
      bestRef.current = score;
      setBest(score);
      try {
        localStorage.setItem(key, String(score));
      } catch {
        // See above.
      }
      return true;
    },
    [key]
  );

  return { best, submit };
}
