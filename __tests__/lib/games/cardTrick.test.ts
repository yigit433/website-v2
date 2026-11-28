import { describe, it, expect } from "vitest";
import { CARD_COUNT, REVEAL_INDEX, ROUNDS, columns, drawCards, gather } from "@/lib/games/cardTrick";

describe("21-card trick", () => {
  it("draws 21 different cards dealt into three columns of seven", () => {
    const cards = drawCards();
    expect(new Set(cards.map((c) => c.id)).size).toBe(CARD_COUNT);
    expect(columns(cards).map((c) => c.length)).toEqual([7, 7, 7]);
  });

  it.each(Array.from({ length: CARD_COUNT }, (_, i) => i))(
    "finds the card that starts at position %i",
    (start) => {
      let cards = drawCards();
      const chosen = cards[start];
      for (let round = 0; round < ROUNDS; round++) {
        const column = columns(cards).findIndex((col) => col.includes(chosen));
        cards = gather(cards, column);
      }
      expect(cards[REVEAL_INDEX]).toBe(chosen);
    }
  );
});
