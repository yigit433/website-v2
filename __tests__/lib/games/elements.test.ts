import { describe, it, expect } from "vitest";
import { ELEMENT_SYMBOLS, element } from "@/lib/games/elements";

describe("element symbols", () => {
  it("has all 118 elements in order", () => {
    expect(ELEMENT_SYMBOLS).toHaveLength(118);
    expect(new Set(ELEMENT_SYMBOLS).size).toBe(118);
  });

  it("looks elements up by symbol, in any case", () => {
    expect(element("fe")).toEqual({ symbol: "Fe", number: 26 });
    expect(element("OG")).toEqual({ symbol: "Og", number: 118 });
    expect(element("j")).toBeNull();
  });
});
