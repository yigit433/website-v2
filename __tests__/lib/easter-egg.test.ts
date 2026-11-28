import { describe, it, expect, vi } from "vitest";
import { SECRET_WORD, onEasterEgg, openEasterEgg, secretClicker, secretTyper } from "@/lib/easter-egg";

describe("easter egg secrets", () => {
  it("spots the secret word in a stream of keys", () => {
    const typed = secretTyper();
    const keys = ["a", "4", "Shift", ...SECRET_WORD.split("")];
    expect(keys.map(typed)).toEqual([false, false, false, false, false, true]);
    // Starts over afterwards.
    expect(SECRET_WORD.split("").map(typed).at(-1)).toBe(true);
  });

  it("needs five quick clicks in a row", () => {
    const click = secretClicker(5, 600);
    expect([0, 100, 200, 300].map(click)).toEqual([false, false, false, false]);
    expect(click(400)).toBe(true);
    // A pause resets the count.
    expect([1000, 1100, 1200, 1300, 2500].map(click)).toEqual([false, false, false, false, false]);
  });

  it("opens through a window event", () => {
    const listener = vi.fn();
    const off = onEasterEgg(listener);
    openEasterEgg();
    off();
    openEasterEgg();
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
