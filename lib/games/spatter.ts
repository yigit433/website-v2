/**
 * Bloodstain pattern analysis, simplified to the wall. Drops fly out from one
 * point; each stain is an ellipse stretched along its flight, with the tail
 * pointing away from where the blood came from. The impact angle follows
 * from the stain's shape: sin(angle) = width / length.
 */
export const WALL = { width: 400, height: 260 } as const;
export const ROUNDS = 5;
/** Guesses further than this (wall units, read as cm) score nothing. */
export const MAX_ERROR = 100;

export type Point = { x: number; y: number };
export type Stain = Point & {
  /** Flight direction in radians (the tail points this way). */
  direction: number;
  /** Half width and half length of the ellipse. */
  width: number;
  length: number;
  /** Impact angle in degrees, from width / length. */
  impact: number;
};
export type Round = { origin: Point; stains: Stain[] };

const MARGIN = 22;

/**
 * A round's hidden origin and its stains. Later rounds have more stains and
 * wobblier directions, so the lines no longer meet in one neat point.
 */
export function makeRound(round: number, rand: () => number = Math.random): Round {
  const origin = {
    x: 90 + rand() * (WALL.width - 180),
    y: 70 + rand() * (WALL.height - 140),
  };
  const count = 5 + Math.floor(round / 2);
  const wobble = (round * 3 * Math.PI) / 180; // up to 12° by the last round
  const start = rand() * Math.PI * 2;
  const stains: Stain[] = [];

  for (let i = 0; i < count; i++) {
    const spread = start + (i * Math.PI * 2) / count + (rand() - 0.5) * 0.6;
    for (let attempt = 0; attempt < 12; attempt++) {
      const reach = 45 + rand() * 110 * (1 - attempt / 14);
      const x = origin.x + Math.cos(spread) * reach;
      const y = origin.y + Math.sin(spread) * reach;
      if (x < MARGIN || x > WALL.width - MARGIN || y < MARGIN || y > WALL.height - MARGIN) continue;
      const impact = 25 + rand() * 50;
      const width = 2.6 + rand() * 2.4;
      stains.push({
        x,
        y,
        direction: spread + (rand() - 0.5) * 2 * wobble,
        width,
        length: width / Math.sin((impact * Math.PI) / 180),
        impact,
      });
      break;
    }
  }
  return { origin, stains };
}

export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** 100 for a perfect guess, falling to 0 at MAX_ERROR. */
export const scoreGuess = (error: number) => Math.round(100 * Math.max(0, 1 - error / MAX_ERROR));

/** Mean and (population) standard deviation. */
export function meanAndSd(values: number[]): { mean: number; sd: number } {
  if (values.length === 0) return { mean: 0, sd: 0 };
  const mean = values.reduce((a, v) => a + v, 0) / values.length;
  const variance = values.reduce((a, v) => a + (v - mean) ** 2, 0) / values.length;
  return { mean, sd: Math.sqrt(variance) };
}
