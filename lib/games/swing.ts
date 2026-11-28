/**
 * Web swing: a little spider swings across the city on its silk. Hold to
 * shoot a strand at the hook up ahead and swing on it, let go to fly; the
 * strand reels in while held, which is what keeps the swing going. Fall to
 * the street and it's over. The score is the distance covered.
 */
export const FIELD = { width: 360, height: 300 } as const;
/** Falling past this line is landing in the street. */
export const STREET_Y = 288;
export const GRAVITY = 720;
/** Longest strand the spider can shoot. */
export const MAX_ROPE = 190;
/** The strand never reels in shorter than this. */
export const MIN_ROPE = 55;
/** How fast a held strand reels in, in units per second. */
export const REEL = 55;
export const MAX_SPEED = 560;
/** Hooks hang in this band near the top of the field. */
export const HOOK_TOP = 28;
export const HOOK_BOTTOM = 108;
/** Ten field units make a metre. */
export const UNITS_PER_METRE = 10;
/** Physics runs in fixed steps, whatever the frame rate. */
export const STEP = 1 / 120;

const FIRST_HOOK = { id: 0, x: 110, y: 60 };
/** Where the spider starts: pulled back on the first strand, ready to swing. */
export const START = { x: FIRST_HOOK.x - 88, y: FIRST_HOOK.y + 62 } as const;

export type Point = { x: number; y: number };
export type Hook = Point & { id: number };

export type Game = {
  pos: Point;
  vel: Point;
  hooks: Hook[];
  /** The hook the spider hangs from, if any, and the strand's length. */
  hook: Hook | null;
  rope: number;
  /** Waits, hanging back on the first strand, until the first press. */
  started: boolean;
  /** Whether the web button was down on the previous step. */
  held: boolean;
  /** Furthest x reached. */
  far: number;
  swings: number;
  over: boolean;
  /** Where the next hook goes. */
  nextX: number;
  nextId: number;
};

export type GameEvent = { type: "attach"; hook: Hook } | { type: "release" } | { type: "miss" } | { type: "over" };

/** Gap from one hook to the next: it widens the further you get. */
export function hookGap(x: number, rand: () => number) {
  const stretch = Math.min(100, x / 100);
  return 115 + stretch + rand() * 55;
}

function addHooks(game: Game, untilX: number, rand: () => number) {
  while (game.nextX < untilX) {
    game.hooks.push({ id: game.nextId++, x: game.nextX, y: HOOK_TOP + rand() * (HOOK_BOTTOM - HOOK_TOP) });
    game.nextX += hookGap(game.nextX, rand);
  }
}

export function newGame(rand: () => number = Math.random): Game {
  const first: Hook = { ...FIRST_HOOK };
  const game: Game = {
    pos: { ...START },
    vel: { x: 0, y: 0 },
    hooks: [first],
    hook: first,
    rope: Math.hypot(first.x - START.x, first.y - START.y),
    started: false,
    held: false,
    far: START.x,
    swings: 0,
    over: false,
    nextX: first.x + 130,
    nextId: 1,
  };
  addHooks(game, FIELD.width * 2, rand);
  return game;
}

/**
 * The hook a strand would catch from here: one above the spider, within
 * reach and not behind it, closest to straight up-and-forward.
 */
export function targetHook(game: Game): Hook | null {
  let best: Hook | null = null;
  let bestScore = Infinity;
  for (const h of game.hooks) {
    const dx = h.x - game.pos.x;
    const dy = h.y - game.pos.y;
    if (dy > -12 || dx < -30 || Math.hypot(dx, dy) > MAX_ROPE) continue;
    // Angle above the horizontal, 90° straight up; ~60° forward is ideal.
    const elevation = Math.atan2(-dy, dx);
    const score = Math.abs(elevation - Math.PI / 3);
    if (score < bestScore) {
      bestScore = score;
      best = h;
    }
  }
  return best;
}

/** Metres covered so far. */
export const distance = (game: Game) => Math.max(0, Math.floor((game.far - START.x) / UNITS_PER_METRE));

/** One fixed physics step. `holding` is whether the web button is down. */
export function step(game: Game, holding: boolean, rand: () => number = Math.random): GameEvent[] {
  if (game.over) return [];
  const events: GameEvent[] = [];

  const pressed = holding && !game.held;
  game.held = holding;
  if (!game.started) {
    if (!holding) return events;
    game.started = true;
  }

  // A held button keeps trying, so pressing a little early still catches
  // the next hook as soon as it comes into reach.
  if (holding && !game.hook) {
    const hook = targetHook(game);
    if (hook) {
      game.hook = hook;
      game.rope = Math.hypot(hook.x - game.pos.x, hook.y - game.pos.y);
      game.swings += 1;
      events.push({ type: "attach", hook });
    } else if (pressed) {
      events.push({ type: "miss" });
    }
  } else if (!holding && game.hook) {
    game.hook = null;
    events.push({ type: "release" });
  }

  const dt = STEP;
  game.vel.y += GRAVITY * dt;
  const speed = Math.hypot(game.vel.x, game.vel.y);
  if (speed > MAX_SPEED) {
    game.vel.x *= MAX_SPEED / speed;
    game.vel.y *= MAX_SPEED / speed;
  }
  game.pos.x += game.vel.x * dt;
  game.pos.y += game.vel.y * dt;

  // A strand only pulls: once taut, keep the spider on its circle and drop
  // the outward part of its velocity.
  if (game.hook) {
    game.rope = Math.max(MIN_ROPE, game.rope - REEL * dt);
    const dx = game.pos.x - game.hook.x;
    const dy = game.pos.y - game.hook.y;
    const d = Math.hypot(dx, dy);
    if (d > game.rope) {
      const nx = dx / d;
      const ny = dy / d;
      game.pos.x = game.hook.x + nx * game.rope;
      game.pos.y = game.hook.y + ny * game.rope;
      const outward = game.vel.x * nx + game.vel.y * ny;
      if (outward > 0) {
        game.vel.x -= outward * nx;
        game.vel.y -= outward * ny;
      }
    }
  }

  game.far = Math.max(game.far, game.pos.x);
  addHooks(game, game.pos.x + FIELD.width * 1.5, rand);
  game.hooks = game.hooks.filter((h) => h.x > game.pos.x - FIELD.width || h === game.hook);

  if (game.pos.y >= STREET_Y) {
    game.over = true;
    game.hook = null;
    events.push({ type: "over" });
  }
  return events;
}
