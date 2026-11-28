"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * "Skins" are show-inspired looks layered on top of light/dark mode
 * (which next-themes still owns). The active skin lives in a
 * `data-skin` attribute on <html>; all colours and decorations react to it
 * in CSS, so switching never needs a re-render of the page content.
 */
export const SKINS = ["default", "blood", "mentalist", "chem", "portal", "sith", "spider"] as const;
export type Skin = (typeof SKINS)[number];

export const DEFAULT_SKIN: Skin = "default";
const STORAGE_KEY = "skin";

const isSkin = (value: unknown): value is Skin =>
  typeof value === "string" && (SKINS as readonly string[]).includes(value);

/**
 * Runs in <head> before first paint so a returning visitor never sees a
 * flash of the default skin.
 */
export const skinInitScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  STORAGE_KEY
)});document.documentElement.dataset.skin=${JSON.stringify(SKINS)}.indexOf(s)>-1?s:${JSON.stringify(
  DEFAULT_SKIN
)};}catch(e){document.documentElement.dataset.skin=${JSON.stringify(DEFAULT_SKIN)};}})();`;

type SkinContextValue = { skin: Skin; setSkin: (skin: Skin) => void };

const SkinContext = createContext<SkinContextValue>({
  skin: DEFAULT_SKIN,
  setSkin: () => {},
});

export function SkinProvider({ children }: { children: ReactNode }) {
  const [skin, setSkinState] = useState<Skin>(DEFAULT_SKIN);

  // Pick up whatever the init script applied. Some responses (e.g. 404
  // pages) are rendered without the <head> script, so fall back to reading
  // the saved choice here and applying it ourselves.
  useEffect(() => {
    let current = document.documentElement.dataset.skin;
    if (!isSkin(current)) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        current = isSkin(stored) ? stored : DEFAULT_SKIN;
      } catch {
        current = DEFAULT_SKIN;
      }
      document.documentElement.dataset.skin = current;
    }
    setSkinState(current as Skin);
  }, []);

  const setSkin = useCallback((next: Skin) => {
    document.documentElement.dataset.skin = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode) — the choice just won't persist.
    }
    setSkinState(next);
  }, []);

  return <SkinContext.Provider value={{ skin, setSkin }}>{children}</SkinContext.Provider>;
}

export const useSkin = () => useContext(SkinContext);
