/**
 * The hidden mini games. Nothing on the site links to them; they open when a
 * visitor types the secret word anywhere (outside form fields), clicks the
 * navbar's skin mark a few times, or types a secret into the command palette.
 */
export const SECRET_WORD = "433";
/** Exact palette queries that reveal the hidden command. */
export const PALETTE_SECRETS = ["433", "oyun", "game", "play", "spiel", "lojë", "loje"];
/** Clicks on the navbar skin mark, each within CLICK_WINDOW_MS of the last. */
export const SECRET_CLICKS = 5;
export const CLICK_WINDOW_MS = 600;

const EVENT = "easter-egg:open";

export const openEasterEgg = () => window.dispatchEvent(new Event(EVENT));

export function onEasterEgg(listener: () => void) {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

/** Feeds typed characters and reports when they spell `word`. */
export function secretTyper(word = SECRET_WORD) {
  let typed = "";
  return (key: string) => {
    if (key.length !== 1) return false;
    typed = (typed + key.toLowerCase()).slice(-word.length);
    if (typed !== word) return false;
    typed = "";
    return true;
  };
}

/** Counts quick clicks and reports the `count`th in a row. */
export function secretClicker(count = SECRET_CLICKS, windowMs = CLICK_WINDOW_MS) {
  let clicks = 0;
  let last = 0;
  return (now: number) => {
    clicks = now - last <= windowMs ? clicks + 1 : 1;
    last = now;
    if (clicks < count) return false;
    clicks = 0;
    return true;
  };
}
