import { describe, it, expect } from "vitest";
import {
  GRAVITY,
  MAX_ROPE,
  MIN_ROPE,
  STEP,
  STREET_Y,
  START,
  distance,
  hookGap,
  newGame,
  step,
  targetHook,
  type Game,
  type GameEvent,
} from "@/lib/games/swing";
import { seeded } from "@/components/Theme/random";

const run = (game: Game, seconds: number, holding: boolean) => {
  const events: GameEvent[] = [];
  for (let i = 0; i < Math.round(seconds / STEP); i++) events.push(...step(game, holding));
  return events;
};

/** A game flying free at a spot, with just the given hooks. */
function flying(x: number, y: number, hooks: { x: number; y: number }[]): Game {
  const game = newGame(seeded(1));
  game.started = true;
  game.hook = null;
  game.pos = { x, y };
  game.vel = { x: 0, y: 0 };
  game.hooks = hooks.map((h, i) => ({ ...h, id: 100 + i }));
  game.nextX = 1e9;
  return game;
}

describe("the start", () => {
  it("waits, hanging back on the first strand, until the first press", () => {
    const game = newGame(seeded(1));
    run(game, 1, false);
    expect(game.pos).toEqual(START);
    expect(game.hook).not.toBeNull();
    run(game, 0.3, true);
    expect(game.pos.x).toBeGreaterThan(START.x);
  });
});

describe("the strand", () => {
  it("keeps the spider within its length and reels in while held, down to a minimum", () => {
    const game = newGame(seeded(2));
    for (let i = 0; i < 600; i++) {
      step(game, true);
      const hook = game.hook!;
      expect(Math.hypot(game.pos.x - hook.x, game.pos.y - hook.y)).toBeLessThanOrEqual(game.rope + 1e-6);
    }
    expect(game.rope).toBe(MIN_ROPE);
  });

  it("lets go when released, and the spider flies free under gravity", () => {
    const game = newGame(seeded(3));
    run(game, 0.4, true);
    const events = step(game, false);
    expect(events).toContainEqual({ type: "release" });
    expect(game.hook).toBeNull();
    const vy = game.vel.y;
    run(game, 0.1, false);
    expect(game.vel.y - vy).toBeCloseTo(GRAVITY * 0.1, 0);
  });
});

describe("aiming", () => {
  it("catches the hook up ahead in reach, nearest to up-and-forward", () => {
    const game = flying(100, 200, [
      { x: 60, y: 120 }, // behind
      { x: 190, y: 120 }, // ahead, shallow
      { x: 150, y: 110 }, // ahead, about 60° up
      { x: 120, y: 230 }, // below
    ]);
    expect(targetHook(game)?.id).toBe(102);
  });

  it("finds nothing out of reach, and a press then misses", () => {
    const game = flying(100, 250, [{ x: 100 + MAX_ROPE, y: 40 }]);
    expect(targetHook(game)).toBeNull();
    expect(step(game, true)).toContainEqual({ type: "miss" });
    // Holding on doesn't miss again.
    expect(step(game, true)).not.toContainEqual({ type: "miss" });
  });

  it("catches a hook as soon as it comes into reach while held", () => {
    const game = flying(0, 120, [{ x: 200, y: 40 }]);
    game.vel = { x: 300, y: -200 };
    const events = run(game, 0.5, true);
    expect(events.map((e) => e.type)).toContain("attach");
    expect(game.swings).toBe(1);
  });
});

describe("the course", () => {
  it("ends when the spider lands in the street", () => {
    const game = flying(100, STREET_Y - 30, []);
    const events = run(game, 1, false);
    expect(events).toEqual([{ type: "over" }]);
    expect(game.over).toBe(true);
    expect(step(game, true)).toEqual([]);
  });

  it("spaces hooks further apart the further you get, and keeps adding them", () => {
    const rand = seeded(4);
    const near = Array.from({ length: 50 }, () => hookGap(0, rand));
    const far = Array.from({ length: 50 }, () => hookGap(20000, rand));
    expect(Math.min(...far)).toBeGreaterThan(Math.min(...near));
    expect(Math.max(...far)).toBeLessThan(300);

    const game = flying(5000, 100, []);
    game.nextX = 5100;
    step(game, false);
    expect(game.hooks.length).toBeGreaterThan(2);
  });

  it("can be swung across a long way by a steady player", () => {
    // Let go on the way up once past the hook; press again near the top of the flight.
    const policy = (g: Game) =>
      g.hook
        ? !(g.pos.x > g.hook.x && g.vel.y < 0 && g.vel.x > 0 && -g.vel.y / g.vel.x > 0.5)
        : g.vel.y > 50 && targetHook(g) !== null;
    for (let seed = 1; seed <= 10; seed++) {
      const rand = seeded(seed);
      const game = newGame(rand);
      for (let i = 0; i < 60 / STEP && !game.over; i++) step(game, policy(game), rand);
      expect(distance(game)).toBeGreaterThan(250);
    }
  });
});
