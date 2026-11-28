/**
 * Crystal guard: laser bolts fly in from every side toward a crystal in the
 * middle. The player turns a blade around it; a bolt that meets the blade
 * bounces back out, one that slips past cracks the crystal. Deflecting in a
 * row raises a score multiplier; bolts come faster and, later, in pairs.
 */
export const FIELD = { width: 360, height: 300 } as const;
export const CENTER = { x: 180, y: 150 } as const;
export const CORE_R = 12;
/** How far from the crystal the blade circles, and half the arc it covers. */
export const GUARD_R = 48;
export const GUARD_HALF = (30 * Math.PI) / 180;
/** Bolts start off-screen: further out than the field's corners. */
export const SPAWN_R = 250;
export const TURN_SPEED = (320 * Math.PI) / 180;
export const LIVES = 3;

const POINTS = 10;
/** Seconds into the game before bolts start coming in pairs. */
const PAIRS_AFTER = 20;

export type Bolt = { id: number; angle: number; dist: number; speed: number; deflected: boolean };

export type Game = {
  bolts: Bolt[];
  /** The blade's angle around the crystal, in radians. */
  guard: number;
  time: number;
  score: number;
  deflected: number;
  streak: number;
  lives: number;
  spawnIn: number;
  nextId: number;
  over: boolean;
};

export type GameEvent =
  | { type: "deflect"; angle: number; points: number; streak: number }
  | { type: "hit"; angle: number }
  | { type: "over" };

/** Keys turn the blade; otherwise it swings toward the pointer's angle. */
export type Input = { turn: -1 | 0 | 1; target: number | null };

export const newGame = (): Game => ({
  bolts: [],
  guard: -Math.PI / 2,
  time: 0,
  score: 0,
  deflected: 0,
  streak: 0,
  lives: LIVES,
  spawnIn: 1,
  nextId: 1,
  over: false,
});

/** Signed smallest difference a − b, in (−π, π]. */
export function angleDiff(a: number, b: number) {
  let d = (a - b) % (2 * Math.PI);
  if (d > Math.PI) d -= 2 * Math.PI;
  if (d <= -Math.PI) d += 2 * Math.PI;
  return d;
}

/** ×1, then ×2 after five in a row, ×3 after ten… */
export const multiplier = (streak: number) => 1 + Math.floor(streak / 5);
export const boltSpeed = (time: number) => Math.min(240, 90 + time * 2.5);
export const spawnInterval = (time: number) => Math.max(0.4, 1.3 - time * 0.02);

export const covers = (guard: number, angle: number) => Math.abs(angleDiff(angle, guard)) <= GUARD_HALF;

export function turnGuard(game: Game, dt: number, input: Input) {
  if (input.turn) game.guard += input.turn * TURN_SPEED * dt;
  else if (input.target !== null) game.guard += angleDiff(input.target, game.guard) * Math.min(1, dt * 22);
  game.guard = angleDiff(game.guard, 0);
}

function spawn(game: Game, angle: number, rand: () => number, extra = 0) {
  game.bolts.push({
    id: game.nextId++,
    angle: angleDiff(angle, 0),
    dist: SPAWN_R + extra,
    speed: boltSpeed(game.time) * (0.9 + rand() * 0.2),
    deflected: false,
  });
}

/** Advance the game by dt seconds. */
export function update(game: Game, dt: number, input: Input, rand: () => number = Math.random): GameEvent[] {
  if (game.over) return [];
  turnGuard(game, dt, input);
  game.time += dt;
  const events: GameEvent[] = [];

  for (const bolt of [...game.bolts]) {
    if (bolt.deflected) {
      bolt.dist += bolt.speed * 1.4 * dt;
      if (bolt.dist > SPAWN_R) game.bolts = game.bolts.filter((b) => b !== bolt);
      continue;
    }
    const before = bolt.dist;
    bolt.dist -= bolt.speed * dt;
    if (before > GUARD_R && bolt.dist <= GUARD_R && covers(game.guard, bolt.angle)) {
      bolt.deflected = true;
      bolt.dist = GUARD_R;
      game.streak += 1;
      game.deflected += 1;
      const points = POINTS * multiplier(game.streak);
      game.score += points;
      events.push({ type: "deflect", angle: bolt.angle, points, streak: game.streak });
    } else if (bolt.dist <= CORE_R) {
      game.bolts = game.bolts.filter((b) => b !== bolt);
      game.lives -= 1;
      game.streak = 0;
      events.push({ type: "hit", angle: bolt.angle });
      if (game.lives <= 0) {
        game.over = true;
        events.push({ type: "over" });
        return events;
      }
    }
  }

  game.spawnIn -= dt;
  if (game.spawnIn <= 0) {
    const angle = rand() * 2 * Math.PI;
    spawn(game, angle, rand);
    // Later on, a second bolt from well around the circle, arriving 0.55–0.85 s
    // behind the first: enough to swing the blade round, even with the keys.
    if (game.time > PAIRS_AFTER && rand() < 0.3) {
      spawn(game, angle + Math.PI * (0.5 + rand()), rand, boltSpeed(game.time) * (0.55 + rand() * 0.3));
    }
    game.spawnIn = spawnInterval(game.time) * (0.75 + rand() * 0.5);
  }
  return events;
}

/** Where a bolt (or anything at an angle and distance) is on the field. */
export const at = (angle: number, dist: number) => ({
  x: CENTER.x + Math.cos(angle) * dist,
  y: CENTER.y + Math.sin(angle) * dist,
});
