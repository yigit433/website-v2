import { describe, it, expect } from "vitest";
import {
  CORE_R,
  GUARD_HALF,
  GUARD_R,
  LIVES,
  SPAWN_R,
  TURN_SPEED,
  angleDiff,
  boltSpeed,
  covers,
  multiplier,
  newGame,
  spawnInterval,
  turnGuard,
  update,
  type Bolt,
  type GameEvent,
} from "@/lib/games/deflect";
import { seeded } from "@/components/Theme/random";

const still = { turn: 0 as const, target: null };
const incoming = (angle: number, dist = GUARD_R + 2): Bolt => ({ id: 1, angle, dist, speed: 100, deflected: false });

describe("angles", () => {
  it("measures the short way round", () => {
    expect(angleDiff(Math.PI - 0.1, -Math.PI + 0.1)).toBeCloseTo(-0.2);
    expect(angleDiff(0.3, 0.1)).toBeCloseTo(0.2);
  });

  it("guards an arc either side of the blade", () => {
    expect(covers(0, GUARD_HALF * 0.9)).toBe(true);
    expect(covers(0, -GUARD_HALF * 0.9)).toBe(true);
    expect(covers(0, GUARD_HALF * 1.1)).toBe(false);
    expect(covers(Math.PI, -Math.PI + 0.1)).toBe(true); // across ±π
  });
});

describe("bolts", () => {
  it("bounce off the blade and score, with a growing multiplier", () => {
    const game = newGame();
    game.spawnIn = 99;
    game.guard = 1;
    let events: GameEvent[] = [];
    for (let i = 0; i < 5; i++) {
      game.bolts = [incoming(1)];
      events = update(game, 0.05, still);
    }
    expect(events).toEqual([{ type: "deflect", angle: 1, points: 20, streak: 5 }]);
    expect(game.score).toBe(10 * 4 + 20);
    expect(game.bolts[0].deflected).toBe(true);
    expect(multiplier(10)).toBe(3);
  });

  it("crack the crystal when they slip past, and end the game on the third", () => {
    const game = newGame();
    game.spawnIn = 99;
    game.guard = 0;
    game.streak = 7;
    game.bolts = [incoming(Math.PI, CORE_R + 1)];
    expect(update(game, 0.05, still)).toEqual([{ type: "hit", angle: Math.PI }]);
    expect(game.lives).toBe(LIVES - 1);
    expect(game.streak).toBe(0);
    game.lives = 1;
    game.bolts = [incoming(Math.PI, CORE_R + 1)];
    expect(update(game, 0.05, still).map((e) => e.type)).toEqual(["hit", "over"]);
    expect(game.over).toBe(true);
  });

  it("leave the field after a deflection", () => {
    const game = newGame();
    game.spawnIn = 99;
    game.bolts = [{ ...incoming(0, SPAWN_R - 1), deflected: true }];
    update(game, 0.05, still);
    expect(game.bolts).toEqual([]);
  });

  it("come from off-screen, faster and more often as time goes on", () => {
    const game = newGame();
    game.spawnIn = 0;
    update(game, 0.016, still, seeded(3));
    expect(game.bolts).toHaveLength(1);
    expect(game.bolts[0].dist).toBe(SPAWN_R);
    expect(boltSpeed(40)).toBeGreaterThan(boltSpeed(0));
    expect(spawnInterval(40)).toBeLessThan(spawnInterval(0));
    expect(spawnInterval(1000)).toBe(0.4);
  });

  it("come in pairs later, the second far enough behind to reach", () => {
    const rand = seeded(11);
    let pairs = 0;
    for (let i = 0; i < 200; i++) {
      const game = newGame();
      game.time = 30;
      game.spawnIn = 0;
      update(game, 0.016, still, rand);
      if (game.bolts.length === 2) {
        pairs++;
        const [first, second] = game.bolts;
        const swing = Math.abs(angleDiff(second.angle, first.angle));
        const gap = (second.dist - first.dist) / boltSpeed(game.time);
        // Even a full swing with the keys fits in the gap between arrivals.
        expect(swing / TURN_SPEED).toBeLessThan(gap * 1.2);
      }
    }
    expect(pairs).toBeGreaterThan(20);
  });
});

describe("the blade", () => {
  it("turns with the keys or swings toward the pointer", () => {
    const game = newGame();
    game.guard = 0;
    turnGuard(game, 0.1, { turn: 1, target: null });
    expect(game.guard).toBeCloseTo(TURN_SPEED * 0.1);
    turnGuard(game, 1, { turn: 0, target: -2 });
    expect(game.guard).toBeCloseTo(-2);
  });
});
