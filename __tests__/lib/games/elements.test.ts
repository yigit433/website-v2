import { describe, it, expect } from "vitest";
import {
  ELEMENT_SYMBOLS,
  element,
  groups,
  isSolved,
  normalizeWord,
  singleLetters,
  spell,
  toggleGroup,
} from "@/lib/games/elements";
import { elementWords } from "@/data/elementWords";

const symbols = (word: string) => spell(word)?.map((t) => t.symbol).join("·");

describe("element symbols", () => {
  it("has all 118 elements in order", () => {
    expect(ELEMENT_SYMBOLS).toHaveLength(118);
    expect(element("fe")).toEqual({ symbol: "Fe", number: 26 });
    expect(element("OG")).toEqual({ symbol: "Og", number: 118 });
    expect(element("j")).toBeNull();
  });
});

describe("spell", () => {
  it("writes words with symbols, preferring two-letter ones", () => {
    expect(symbols("bacon")).toBe("Ba·Co·N");
    expect(symbols("KOBAY")).toBe("K·O·Ba·Y");
  });

  it("returns null when a word can't be written", () => {
    expect(spell("Yiğit")).toBeNull(); // no element is G on its own
    expect(spell("")).toBeNull();
  });

  it("ignores accents and non-letters", () => {
    expect(normalizeWord("Işık-çay")).toBe("ISIKCAY");
    expect(normalizeWord("Straße")).toBe("STRASSE");
  });

  it.each(Object.entries(elementWords))("can write every %s game word", (_, words) => {
    for (const word of words) expect(spell(word), word).not.toBeNull();
  });
});

describe("grouping letters", () => {
  it("pairs a letter with the next and splits a pair again", () => {
    const word = "BACON";
    let g = singleLetters(word);
    g = toggleGroup(g, 0); // BA
    expect(groups(word, g)).toEqual(["BA", "C", "O", "N"]);
    g = toggleGroup(g, 1); // CO
    expect(groups(word, g)).toEqual(["BA", "CO", "N"]);
    expect(isSolved(word, g)).toBe(true);
    g = toggleGroup(g, 0); // split BA
    expect(groups(word, g)).toEqual(["B", "A", "CO", "N"]);
    expect(isSolved(word, g)).toBe(false);
  });

  it("pairs the last letter with the one before it", () => {
    expect(groups("NEON", toggleGroup(singleLetters("NEON"), 3))).toEqual(["N", "E", "ON"]);
  });

  it("leaves a letter alone when its neighbour is already paired", () => {
    const g = toggleGroup(singleLetters("BACON"), 1); // AC
    expect(toggleGroup(g, 0)).toEqual(g);
  });
});
