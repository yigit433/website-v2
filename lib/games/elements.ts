/** Element symbols in order: index + 1 is the atomic number. */
export const ELEMENT_SYMBOLS =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(
    " "
  );

const NUMBERS = new Map(ELEMENT_SYMBOLS.map((s, i) => [s.toLowerCase(), i + 1]));

export type Tile = { symbol: string; number: number };

/** The element for one or two letters (any case), or null. */
export function element(letters: string): Tile | null {
  const number = NUMBERS.get(letters.toLowerCase());
  if (!number) return null;
  return { symbol: ELEMENT_SYMBOLS[number - 1], number };
}

/**
 * Letters only, without accents, so a typed word can be matched against
 * symbols: "Yiğit" → "YIGIT", "Straße" → "STRASSE".
 */
export function normalizeWord(word: string): string {
  return word
    .replace(/ß/g, "ss")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z]/gi, "")
    .toUpperCase();
}

/**
 * Writes a word with element symbols, preferring two-letter symbols, e.g.
 * "BACON" → Ba·Co·N. Returns null when the word can't be written that way.
 */
export function spell(word: string): Tile[] | null {
  const w = normalizeWord(word).toLowerCase();
  if (!w) return null;
  const memo = new Map<number, Tile[] | null>();

  const from = (i: number): Tile[] | null => {
    if (i === w.length) return [];
    if (memo.has(i)) return memo.get(i)!;
    let result: Tile[] | null = null;
    for (const size of [2, 1]) {
      const tile = i + size <= w.length ? element(w.slice(i, i + size)) : null;
      const rest = tile && from(i + size);
      if (tile && rest) {
        result = [tile, ...rest];
        break;
      }
    }
    memo.set(i, result);
    return result;
  };

  return from(0);
}

/** How the player has grouped a word's letters: group sizes of 1 or 2. */
export type Grouping = number[];

export const singleLetters = (word: string): Grouping => Array.from(word, () => 1);

/** The letters of each group, in order. */
export function groups(word: string, grouping: Grouping): string[] {
  const out: string[] = [];
  let i = 0;
  for (const size of grouping) {
    out.push(word.slice(i, i + size));
    i += size;
  }
  return out;
}

/**
 * Tapping group `index`: a pair splits into two letters; a single letter
 * pairs with the single letter after it (or, at the end, the one before).
 */
export function toggleGroup(grouping: Grouping, index: number): Grouping {
  const next = [...grouping];
  if (next[index] === 2) {
    next.splice(index, 1, 1, 1);
    return next;
  }
  if (next[index + 1] === 1) {
    next.splice(index, 2, 2);
    return next;
  }
  if (index === next.length - 1 && next[index - 1] === 1) {
    next.splice(index - 1, 2, 2);
  }
  return next;
}

/** True when every group is an element symbol. */
export const isSolved = (word: string, grouping: Grouping) =>
  groups(word, grouping).every((g) => element(g) !== null);
