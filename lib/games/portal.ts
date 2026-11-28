/**
 * Portal shot: a ball drops into a fixed entry portal and comes out of the
 * portal the player placed (inside a glowing zone), at the same speed, in
 * the direction they aimed. It then flies under gravity and must reach the
 * goal without touching a rock or falling off the bottom.
 */
export const FIELD = { width: 400, height: 260 } as const;
export const GRAVITY = 520;
export const BALL_R = 5;
export const PORTAL_R = 14;
export const STEP = 1 / 240;
/** The ball enters the field already falling, as if dropped from this high
    above it: exit speed (and so range) grows with the height of the fall. */
export const DROP = 150;
const LAUNCH_SPEED = Math.sqrt(2 * GRAVITY * DROP);
const MAX_TIME = 6;
const BOUNCE = 0.8;

export type Vec = { x: number; y: number };
export type Rect = { x: number; y: number; w: number; h: number };
export type Level = { entry: Vec; zone: Rect; goal: Vec & { r: number }; rocks: Rect[] };
export type Exit = { x: number; y: number; angle: number };
export type Outcome = "goal" | "crash" | "fell" | "lost";
export type Sim = { pos: Vec; vel: Vec; t: number; cooldown: number; teleported: boolean; outcome: Outcome | null };

/**
 * Easiest first. A brute-force search over each zone (5-unit grid, 0.5°
 * steps) gives the typical angle that still scores from a given spot:
 * level 3 ≈ 10°, level 4 ≈ 6°, level 5 ≈ 4.5°. Re-check after editing;
 * __tests__/lib/games/portal.test.ts holds one known solution per level.
 */
export const LEVELS: Level[] = [
  // 1: just aim across.
  { entry: { x: 70, y: 80 }, zone: { x: 20, y: 160, w: 110, h: 80 }, goal: { x: 320, y: 190, r: 14 }, rocks: [] },
  // 2: the goal is up high.
  { entry: { x: 60, y: 70 }, zone: { x: 20, y: 190, w: 110, h: 55 }, goal: { x: 315, y: 70, r: 14 }, rocks: [] },
  // 3: thread the gap between two rocks.
  {
    entry: { x: 340, y: 60 },
    zone: { x: 290, y: 150, w: 95, h: 90 },
    goal: { x: 50, y: 200, r: 14 },
    rocks: [
      { x: 170, y: 0, w: 18, h: 110 },
      { x: 170, y: 175, w: 18, h: 85 },
    ],
  },
  // 4: arc over a wall.
  {
    entry: { x: 60, y: 60 },
    zone: { x: 20, y: 120, w: 100, h: 120 },
    goal: { x: 320, y: 220, r: 14 },
    rocks: [{ x: 200, y: 95, w: 18, h: 165 }],
  },
  // 5: under the shelf and into the corner.
  {
    entry: { x: 200, y: 50 },
    zone: { x: 300, y: 40, w: 85, h: 90 },
    goal: { x: 55, y: 220, r: 16 },
    rocks: [
      { x: 20, y: 150, w: 90, h: 14 },
      { x: 165, y: 150, w: 16, h: 110 },
    ],
  },
];

export const inRect = (p: Vec, r: Rect) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;

/** Keep a point inside a rectangle. */
export const clampTo = (p: Vec, r: Rect): Vec => ({
  x: Math.min(r.x + r.w, Math.max(r.x, p.x)),
  y: Math.min(r.y + r.h, Math.max(r.y, p.y)),
});

const hitsRect = (p: Vec, radius: number, r: Rect) => {
  const cx = Math.max(r.x, Math.min(p.x, r.x + r.w));
  const cy = Math.max(r.y, Math.min(p.y, r.y + r.h));
  return (p.x - cx) ** 2 + (p.y - cy) ** 2 < radius * radius;
};

/** The ball starts just above the screen, straight over the entry portal. */
export const startSim = (level: Level): Sim => ({
  pos: { x: level.entry.x, y: -BALL_R },
  vel: { x: 0, y: LAUNCH_SPEED },
  t: 0,
  cooldown: 0,
  teleported: false,
  outcome: null,
});

/** Advance the simulation by one STEP (mutates and returns it). */
export function step(sim: Sim, level: Level, exit: Exit): Sim {
  if (sim.outcome) return sim;
  sim.t += STEP;
  sim.cooldown = Math.max(0, sim.cooldown - STEP);
  sim.vel.y += GRAVITY * STEP;
  sim.pos.x += sim.vel.x * STEP;
  sim.pos.y += sim.vel.y * STEP;

  // Into the entry portal: out of the exit at the same speed, aimed.
  if (sim.cooldown === 0 && Math.hypot(sim.pos.x - level.entry.x, sim.pos.y - level.entry.y) < PORTAL_R) {
    const speed = Math.hypot(sim.vel.x, sim.vel.y);
    const dir = { x: Math.cos(exit.angle), y: Math.sin(exit.angle) };
    sim.pos = { x: exit.x + dir.x * (PORTAL_R + BALL_R), y: exit.y + dir.y * (PORTAL_R + BALL_R) };
    sim.vel = { x: dir.x * speed, y: dir.y * speed };
    sim.cooldown = 0.25;
    sim.teleported = true;
  }

  // Side walls and ceiling bounce.
  if (sim.pos.x < BALL_R || sim.pos.x > FIELD.width - BALL_R) {
    sim.pos.x = Math.min(FIELD.width - BALL_R, Math.max(BALL_R, sim.pos.x));
    sim.vel.x = -sim.vel.x * BOUNCE;
  }
  if (sim.teleported && sim.pos.y < BALL_R && sim.vel.y < 0) {
    sim.pos.y = BALL_R;
    sim.vel.y = -sim.vel.y * BOUNCE;
  }

  if (Math.hypot(sim.pos.x - level.goal.x, sim.pos.y - level.goal.y) < level.goal.r) sim.outcome = "goal";
  else if (level.rocks.some((r) => hitsRect(sim.pos, BALL_R, r))) sim.outcome = "crash";
  else if (sim.pos.y > FIELD.height + BALL_R * 4) sim.outcome = "fell";
  else if (sim.t > MAX_TIME) sim.outcome = "lost";
  return sim;
}

/** Run a whole shot without drawing (tests, level design). */
export function simulate(level: Level, exit: Exit): Outcome {
  const sim = startSim(level);
  while (!sim.outcome) step(sim, level, exit);
  return sim.outcome;
}

/** The first stretch of the path out of the exit portal, as an aiming hint. */
export function previewPath(level: Level, exit: Exit, seconds = 0.2, every = 6): Vec[] {
  // Speed out of the exit equals the fall speed into the entry portal.
  const fall = level.entry.y + BALL_R;
  const speed = Math.sqrt(LAUNCH_SPEED ** 2 + 2 * GRAVITY * fall);
  const dir = { x: Math.cos(exit.angle), y: Math.sin(exit.angle) };
  const pos = { x: exit.x + dir.x * (PORTAL_R + BALL_R), y: exit.y + dir.y * (PORTAL_R + BALL_R) };
  const vel = { x: dir.x * speed, y: dir.y * speed };
  const points: Vec[] = [];
  const steps = Math.round(seconds / STEP);
  for (let i = 1; i <= steps; i++) {
    vel.y += GRAVITY * STEP;
    pos.x += vel.x * STEP;
    pos.y += vel.y * STEP;
    if (i % every === 0) points.push({ ...pos });
  }
  return points;
}

/** Points for a level: 100, minus 20 per miss, never below 20. */
export const levelPoints = (misses: number) => Math.max(20, 100 - 20 * misses);
