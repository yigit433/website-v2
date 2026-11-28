import { describe, it, expect } from "vitest";
import { MAX_ERROR, ROUNDS, WALL, makeRound, meanAndSd, scoreGuess } from "@/lib/games/spatter";
import { seeded } from "@/components/Theme/random";

/** Smallest angle between two directions, in degrees. */
const angleBetween = (a: number, b: number) => {
  const d = Math.abs(a - b) % (2 * Math.PI);
  return (Math.min(d, 2 * Math.PI - d) * 180) / Math.PI;
};

describe("bloodstain rounds", () => {
  it.each(Array.from({ length: ROUNDS }, (_, i) => i))("round %i: stains on the wall, tails away from the origin", (round) => {
    for (let seed = 1; seed <= 20; seed++) {
      const { origin, stains } = makeRound(round, seeded(seed * 7 + round));
      expect(stains.length).toBeGreaterThanOrEqual(4);
      for (const s of stains) {
        expect(s.x).toBeGreaterThan(0);
        expect(s.x).toBeLessThan(WALL.width);
        expect(s.y).toBeGreaterThan(0);
        expect(s.y).toBeLessThan(WALL.height);
        // Flight direction points away from the origin, give or take the
        // round's wobble (≤ 12°).
        const away = Math.atan2(s.y - origin.y, s.x - origin.x);
        expect(angleBetween(s.direction, away)).toBeLessThanOrEqual(12.5);
        // sin(impact) = width / length
        expect(Math.sin((s.impact * Math.PI) / 180)).toBeCloseTo(s.width / s.length, 6);
      }
    }
  });

  it("scores 100 for a perfect guess, nothing past the limit", () => {
    expect(scoreGuess(0)).toBe(100);
    expect(scoreGuess(MAX_ERROR / 2)).toBe(50);
    expect(scoreGuess(MAX_ERROR * 2)).toBe(0);
  });

  it("summarises errors with mean and standard deviation", () => {
    expect(meanAndSd([2, 4, 4, 4, 5, 5, 7, 9])).toEqual({ mean: 5, sd: 2 });
    expect(meanAndSd([])).toEqual({ mean: 0, sd: 0 });
  });
});
