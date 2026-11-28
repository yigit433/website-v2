/**
 * Synthesis: atoms fall, the player moves a flask to catch them. Catching
 * the atoms the current recipe still needs completes the molecule; any
 * other atom contaminates the flask and costs a life. Each molecule makes
 * the atoms fall faster and more often. A rare golden "Ld" (Loadium, 433)
 * tile is a bonus.
 */
export const FIELD = { width: 360, height: 300 } as const;
export const TILE = 30;
/** The flask's mouth height and how far either side of it still catches. */
export const FLASK = { mouthY: 246, catchHalf: 26, halfWidth: 30, speed: 300 } as const;
export const LIVES = 3;
export const BONUS = { symbol: "Ld", number: 433, points: 433 } as const;

const POINTS_PER_ATOM = 10;
const NEEDED_CHANCE = 0.55;
const BONUS_CHANCE = 0.035;

export type Molecule = { id: string; parts: [symbol: string, count: number][] };

export const MOLECULES: Molecule[] = [
  { id: "water", parts: [["H", 2], ["O", 1]] },
  { id: "salt", parts: [["Na", 1], ["Cl", 1]] },
  { id: "carbonDioxide", parts: [["C", 1], ["O", 2]] },
  { id: "ammonia", parts: [["N", 1], ["H", 3]] },
  { id: "methane", parts: [["C", 1], ["H", 4]] },
  { id: "limestone", parts: [["Ca", 1], ["C", 1], ["O", 3]] },
  { id: "bakingSoda", parts: [["Na", 1], ["H", 1], ["C", 1], ["O", 3]] },
  { id: "sulfuricAcid", parts: [["H", 2], ["S", 1], ["O", 4]] },
];

/** Atoms that turn up to trip the player (minus whatever the recipe uses). */
const DISTRACTORS = ["He", "Li", "B", "F", "Ne", "Mg", "Si", "P", "Ar", "K", "Fe", "Cu", "Zn", "Ag", "Au"];

const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉";
const subscript = (n: number) => String(n).replace(/\d/g, (d) => SUBSCRIPTS[Number(d)]);

/** "H₂SO₄" */
export const formula = (m: Molecule) => m.parts.map(([s, n]) => (n > 1 ? s + subscript(n) : s)).join("");

export type Atom = { id: number; symbol: string; x: number; y: number; speed: number; bonus: boolean };

export type Game = {
  atoms: Atom[];
  flaskX: number;
  /** Molecules completed so far; also the difficulty level. */
  made: number;
  /** Atoms of the current recipe caught so far, by symbol. */
  filled: Record<string, number>;
  score: number;
  lives: number;
  spawnIn: number;
  nextId: number;
  over: boolean;
};

export type GameEvent =
  | { type: "catch"; symbol: string; x: number; points: number }
  | { type: "bonus"; x: number; points: number }
  | { type: "wrong"; symbol: string; x: number }
  | { type: "complete"; molecule: Molecule; points: number }
  | { type: "over" };

export type Input = { left: boolean; right: boolean; target: number | null };

export const newGame = (): Game => ({
  atoms: [],
  flaskX: FIELD.width / 2,
  made: 0,
  filled: {},
  score: 0,
  lives: LIVES,
  spawnIn: 0.6,
  nextId: 1,
  over: false,
});

export const recipe = (game: Game) => MOLECULES[game.made % MOLECULES.length];

/** Symbols still needed, with how many of each. */
export const remaining = (game: Game) =>
  recipe(game)
    .parts.map(([symbol, count]) => [symbol, count - (game.filled[symbol] ?? 0)] as const)
    .filter(([, left]) => left > 0);

/** How full the flask is for the current recipe, 0–1. */
export function progress(game: Game) {
  const parts = recipe(game).parts;
  const total = parts.reduce((a, [, n]) => a + n, 0);
  const caught = parts.reduce((a, [s]) => a + (game.filled[s] ?? 0), 0);
  return caught / total;
}

/** Fall speed (units/s) and seconds between atoms at a level. */
export const fallSpeed = (level: number) => Math.min(175, 62 + level * 9);
export const spawnInterval = (level: number) => Math.max(0.42, 0.95 - level * 0.05);

const pick = <T,>(items: readonly T[], rand: () => number) => items[Math.floor(rand() * items.length)];

/** Which atom to drop next: a needed one, the bonus, or a decoy. */
export function nextSymbol(game: Game, rand: () => number): { symbol: string; bonus: boolean } {
  const left = remaining(game);
  const roll = rand();
  if (left.length && roll < NEEDED_CHANCE) {
    // Weighted by how many of each are still missing.
    const pool = left.flatMap(([s, n]) => Array.from({ length: n }, () => s));
    return { symbol: pick(pool, rand), bonus: false };
  }
  if (roll < NEEDED_CHANCE + BONUS_CHANCE) return { symbol: BONUS.symbol, bonus: true };
  // Decoys: foreign atoms, plus recipe atoms that are already complete,
  // so the player has to keep count.
  const used = new Set(recipe(game).parts.map(([s]) => s));
  const full = recipe(game)
    .parts.filter(([s, n]) => (game.filled[s] ?? 0) >= n)
    .map(([s]) => s);
  const pool = [...DISTRACTORS.filter((s) => !used.has(s)), ...full, ...full];
  return { symbol: pick(pool, rand), bonus: false };
}

export function moveFlask(game: Game, dt: number, input: Input) {
  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (dir) game.flaskX += dir * FLASK.speed * dt;
  else if (input.target !== null) game.flaskX += (input.target - game.flaskX) * Math.min(1, dt * 18);
  game.flaskX = Math.min(FIELD.width - FLASK.halfWidth, Math.max(FLASK.halfWidth, game.flaskX));
}

/** Catch one atom into the flask; returns what happened. */
export function catchAtom(game: Game, atom: Atom): GameEvent[] {
  if (atom.bonus) {
    game.score += BONUS.points;
    return [{ type: "bonus", x: atom.x, points: BONUS.points }];
  }
  const need = recipe(game).parts.find(([s]) => s === atom.symbol)?.[1] ?? 0;
  const have = game.filled[atom.symbol] ?? 0;
  if (have >= need) {
    game.lives -= 1;
    const events: GameEvent[] = [{ type: "wrong", symbol: atom.symbol, x: atom.x }];
    if (game.lives <= 0) {
      game.over = true;
      events.push({ type: "over" });
    }
    return events;
  }

  game.filled[atom.symbol] = have + 1;
  game.score += POINTS_PER_ATOM;
  const events: GameEvent[] = [{ type: "catch", symbol: atom.symbol, x: atom.x, points: POINTS_PER_ATOM }];
  if (remaining(game).length === 0) {
    const molecule = recipe(game);
    const points = 50 + game.made * 10;
    game.score += points;
    game.made += 1;
    game.filled = {};
    game.atoms = []; // a breather before the next recipe
    game.spawnIn = 0.8;
    events.push({ type: "complete", molecule, points });
  }
  return events;
}

/** Advance the game by dt seconds. */
export function update(game: Game, dt: number, input: Input, rand: () => number = Math.random): GameEvent[] {
  if (game.over) return [];
  moveFlask(game, dt, input);
  const events: GameEvent[] = [];

  for (const atom of [...game.atoms]) {
    const before = atom.y;
    atom.y += atom.speed * dt;
    const bottom = atom.y + TILE / 2;
    // Caught when its bottom edge crosses the mouth above the flask.
    if (before + TILE / 2 < FLASK.mouthY && bottom >= FLASK.mouthY && Math.abs(atom.x - game.flaskX) <= FLASK.catchHalf) {
      game.atoms = game.atoms.filter((a) => a !== atom);
      events.push(...catchAtom(game, atom));
      if (game.over || events.some((e) => e.type === "complete")) return events;
    } else if (atom.y - TILE / 2 > FIELD.height) {
      game.atoms = game.atoms.filter((a) => a !== atom); // missed: no penalty
    }
  }

  game.spawnIn -= dt;
  if (game.spawnIn <= 0) {
    const { symbol, bonus } = nextSymbol(game, rand);
    const margin = TILE / 2 + 4;
    game.atoms.push({
      id: game.nextId++,
      symbol,
      bonus,
      x: margin + rand() * (FIELD.width - margin * 2),
      y: -TILE / 2,
      speed: fallSpeed(game.made) * (0.9 + rand() * 0.2),
    });
    game.spawnIn = spawnInterval(game.made) * (0.75 + rand() * 0.5);
  }
  return events;
}
