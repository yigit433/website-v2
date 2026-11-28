import { describe, it, expect } from "vitest";
import { LEVELS, clampTo, inRect, levelPoints, previewPath, simulate } from "@/lib/games/portal";

const rad = (deg: number) => (deg * Math.PI) / 180;

// One shot per level that scores, found by brute force over each zone
// (the middle of the widest working angle range). If a level changes,
// find a new one and check the level is still fair.
const SOLUTIONS = [
  { x: 75, y: 220, deg: -45.25 },
  { x: 45, y: 200, deg: -56 },
  { x: 320, y: 235, deg: -137.75 },
  { x: 20, y: 155, deg: -42.25 },
  { x: 300, y: 70, deg: 161.25 },
];

describe("portal levels", () => {
  it.each(LEVELS.map((level, i) => [i + 1, level, SOLUTIONS[i]] as const))(
    "level %i can be solved from inside its zone",
    (_, level, shot) => {
      expect(inRect(shot, level.zone)).toBe(true);
      expect(simulate(level, { x: shot.x, y: shot.y, angle: rad(shot.deg) })).toBe("goal");
    }
  );

  it("misses when aimed the wrong way", () => {
    const level = LEVELS[0];
    expect(simulate(level, { x: 75, y: 220, angle: rad(90) })).not.toBe("goal");
  });

  it("previews the start of the path out of the exit portal", () => {
    const shot = SOLUTIONS[0];
    const points = previewPath(LEVELS[0], { x: shot.x, y: shot.y, angle: rad(shot.deg) });
    expect(points.length).toBeGreaterThan(3);
    // Heading up and to the right.
    expect(points.at(-1)!.x).toBeGreaterThan(shot.x);
    expect(points.at(-1)!.y).toBeLessThan(shot.y);
  });

  it("keeps the exit portal inside the zone and scores misses", () => {
    const zone = LEVELS[0].zone;
    expect(clampTo({ x: -50, y: 999 }, zone)).toEqual({ x: zone.x, y: zone.y + zone.h });
    expect(levelPoints(0)).toBe(100);
    expect(levelPoints(2)).toBe(60);
    expect(levelPoints(10)).toBe(20);
  });
});
