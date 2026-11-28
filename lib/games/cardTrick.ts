/**
 * The 21-card trick. Cards are dealt row by row into three columns of seven;
 * the player says which column holds their card; that column is gathered
 * into the middle of the pack and the cards are dealt again. After three
 * rounds the card is always the 11th of the 21.
 */
export const SUITS = ["♠", "♥", "♦", "♣"] as const;
export const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"] as const;

export type Card = { id: string; rank: (typeof RANKS)[number]; suit: (typeof SUITS)[number] };

export const CARD_COUNT = 21;
export const ROUNDS = 3;
/** Where the chosen card ends up after ROUNDS gathers. */
export const REVEAL_INDEX = 10;

export const isRed = (card: Card) => card.suit === "♥" || card.suit === "♦";

/** 21 different cards drawn from a full 52-card deck. */
export function drawCards(rand: () => number = Math.random): Card[] {
  const deck: Card[] = SUITS.flatMap((suit) => RANKS.map((rank) => ({ id: `${rank}${suit}`, rank, suit })));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck.slice(0, CARD_COUNT);
}

/** Deal row by row into three columns. */
export function columns(cards: Card[]): Card[][] {
  return [0, 1, 2].map((c) => cards.filter((_, i) => i % 3 === c));
}

/** Gather the columns with the chosen one in the middle. */
export function gather(cards: Card[], chosen: number): Card[] {
  const cols = columns(cards);
  const others = [0, 1, 2].filter((c) => c !== chosen);
  return [...cols[others[0]], ...cols[chosen], ...cols[others[1]]];
}
