import { describe, it, expect } from "vitest";
import { element } from "@/lib/games/elements";
import {
  BONUS,
  FIELD,
  FLASK,
  LIVES,
  MOLECULES,
  TILE,
  catchAtom,
  fallSpeed,
  formula,
  moveFlask,
  newGame,
  nextSymbol,
  progress,
  recipe,
  spawnInterval,
  update,
  type Atom,
} from "@/lib/games/synthesis";
import { seeded } from "@/components/Theme/random";

const atom = (symbol: string, over: Partial<Atom> = {}): Atom => ({
  id: 1,
  symbol,
  x: FIELD.width / 2,
  y: 0,
  speed: 100,
  bonus: false,
  ...over,
});
const still = { left: false, right: false, target: null };

describe("recipes", () => {
  it("writes formulas with subscripts", () => {
    expect(MOLECULES.map(formula)).toEqual(["H₂O", "NaCl", "CO₂", "NH₃", "CH₄", "CaCO₃", "NaHCO₃", "H₂SO₄"]);
  });

  it("only uses real elements", () => {
    for (const m of MOLECULES) for (const [s] of m.parts) expect(element(s), s).not.toBeNull();
  });

  it("drops needed atoms or decoys that aren't in the recipe yet", () => {
    const game = newGame(); // water: H₂O
    const rand = seeded(5);
    for (let i = 0; i < 300; i++) {
      const { symbol, bonus } = nextSymbol(game, rand);
      if (bonus) expect(symbol).toBe(BONUS.symbol);
      else expect(element(symbol), symbol).not.toBeNull();
    }
  });

  it("uses a finished part of the recipe as a decoy", () => {
    const game = newGame();
    game.filled = { H: 2 }; // only O still needed
    const rand = seeded(9);
    const symbols = Array.from({ length: 400 }, () => nextSymbol(game, rand).symbol);
    expect(symbols).toContain("O");
    expect(symbols).toContain("H");
  });
});

describe("catching atoms", () => {
  it("completes a molecule, scores it and moves to the next recipe", () => {
    const game = newGame();
    game.atoms = [atom("He")];
    catchAtom(game, atom("H"));
    expect(progress(game)).toBeCloseTo(1 / 3);
    catchAtom(game, atom("H"));
    const events = catchAtom(game, atom("O"));
    expect(events.map((e) => e.type)).toEqual(["catch", "complete"]);
    expect(game.made).toBe(1);
    expect(game.score).toBe(30 + 50);
    expect(game.filled).toEqual({});
    expect(game.atoms).toEqual([]); // cleared for a breather
    expect(formula(recipe(game))).toBe("NaCl");
  });

  it("loses a life for a foreign atom or one too many", () => {
    const game = newGame();
    catchAtom(game, atom("H"));
    catchAtom(game, atom("H"));
    expect(catchAtom(game, atom("H"))[0].type).toBe("wrong"); // a third H
    expect(catchAtom(game, atom("Fe"))[0].type).toBe("wrong");
    expect(game.lives).toBe(LIVES - 2);
    const last = catchAtom(game, atom("Au"));
    expect(last.map((e) => e.type)).toEqual(["wrong", "over"]);
    expect(game.over).toBe(true);
  });

  it("gives the golden Ld bonus without touching the recipe", () => {
    const game = newGame();
    catchAtom(game, atom(BONUS.symbol, { bonus: true }));
    expect(game.score).toBe(433);
    expect(game.filled).toEqual({});
    expect(game.lives).toBe(LIVES);
  });
});

describe("update", () => {
  it("catches an atom falling into the flask, not one falling beside it", () => {
    const game = newGame();
    game.spawnIn = 99;
    const y = FLASK.mouthY - TILE / 2 - 1;
    game.atoms = [atom("H", { id: 1, y }), atom("O", { id: 2, y, x: game.flaskX + FLASK.catchHalf + 20 })];
    const events = update(game, 0.05, still);
    expect(events).toEqual([{ type: "catch", symbol: "H", x: game.flaskX, points: 10 }]);
    expect(game.atoms.map((a) => a.symbol)).toEqual(["O"]);
  });

  it("drops missed atoms without a penalty", () => {
    const game = newGame();
    game.spawnIn = 99;
    game.atoms = [atom("Fe", { x: 20, y: FIELD.height + TILE })];
    update(game, 0.016, still);
    expect(game.atoms).toEqual([]);
    expect(game.lives).toBe(LIVES);
  });

  it("spawns atoms faster and quicker as molecules are made", () => {
    expect(fallSpeed(6)).toBeGreaterThan(fallSpeed(0));
    expect(spawnInterval(6)).toBeLessThan(spawnInterval(0));
    expect(spawnInterval(100)).toBe(0.42);
    const game = newGame();
    game.spawnIn = 0;
    update(game, 0.016, still, seeded(1));
    expect(game.atoms).toHaveLength(1);
  });
});

describe("moving the flask", () => {
  it("follows the keys, or eases toward the pointer, and stays on the bench", () => {
    const game = newGame();
    const start = game.flaskX;
    moveFlask(game, 0.1, { left: false, right: true, target: null });
    expect(game.flaskX).toBeCloseTo(start + FLASK.speed * 0.1);
    moveFlask(game, 10, { left: true, right: false, target: null });
    expect(game.flaskX).toBe(FLASK.halfWidth);
    moveFlask(game, 1, { left: false, right: false, target: FIELD.width * 2 });
    expect(game.flaskX).toBe(FIELD.width - FLASK.halfWidth);
  });
});
