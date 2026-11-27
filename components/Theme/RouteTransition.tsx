"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { usePathname } from "next/navigation";

import { registerRouteTransition } from "@/lib/route-transition";
import { useSkin, type Skin } from "./SkinProvider";
import TransitionArt from "./TransitionArt";

/** How long the overlay takes to cover the page before we navigate. */
export const COVER_MS = 600;
/** How long it takes to uncover the new page. */
export const REVEAL_MS = 700;
/** Keep the loader on screen at least this long once the new page is in. */
export const MIN_HOLD_MS = 150;
/** Uncover anyway if the route hasn't changed by then (failed or same-page navigation). */
export const SAFETY_MS = 8000;

type Phase = "cover" | "hold" | "reveal";
type Timers = RefObject<number[]>;

const schedule = (timers: Timers, ms: number, fn: () => void) => {
  timers.current.push(window.setTimeout(fn, ms));
};
const clearAll = (timers: Timers) => {
  timers.current.forEach((id) => window.clearTimeout(id));
  timers.current = [];
};
type Transition = { phase: Phase; skin: Skin; vw: number; vh: number; x: number; y: number; seed: number };

/**
 * Plays the active skin's page transition: cover the page, navigate while a
 * themed loader holds the screen, then uncover the new page once the route
 * has changed. Does nothing for visitors who prefer reduced motion.
 */
export default function RouteTransition() {
  const { skin } = useSkin();
  const pathname = usePathname();
  const [transition, setTransition] = useState<Transition | null>(null);

  const active = useRef<{ fromPath: string; navigated: boolean } | null>(null);
  const timers = useRef<number[]>([]);
  const lastPointer = useRef<{ x: number; y: number; at: number } | null>(null);
  const skinRef = useRef(skin);
  useEffect(() => {
    skinRef.current = skin;
  }, [skin]);

  const reveal = useCallback(() => {
    if (!active.current) return;
    clearAll(timers);
    setTransition((t) => (t ? { ...t, phase: "reveal" } : t));
    schedule(timers, REVEAL_MS, () => {
      active.current = null;
      setTransition(null);
    });
  }, []);

  // Remember where the visitor last pressed, so effects can start from there.
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      lastPointer.current = { x: e.clientX, y: e.clientY, at: Date.now() };
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    const unregister = registerRouteTransition((navigate) => {
      // Already mid-transition or motion is unwelcome: just go.
      if (active.current || reduced?.matches) {
        navigate();
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pointer = lastPointer.current;
      const recent = pointer && Date.now() - pointer.at < 1500;
      active.current = { fromPath: window.location.pathname, navigated: false };
      setTransition({
        phase: "cover",
        skin: skinRef.current,
        vw,
        vh,
        x: recent ? pointer.x : vw / 2,
        y: recent ? pointer.y : vh / 2,
        seed: Math.floor(Math.random() * 1e6),
      });

      schedule(timers, COVER_MS, () => {
        if (!active.current) return;
        active.current.navigated = true;
        setTransition((t) => (t ? { ...t, phase: "hold" } : t));
        navigate();
        schedule(timers, SAFETY_MS, reveal);
      });
    });

    return () => {
      unregister();
      clearAll(timers);
    };
  }, [reveal]);

  // The new page is in: let the loader show briefly, then uncover it.
  useEffect(() => {
    const current = active.current;
    if (current?.navigated && pathname !== current.fromPath) schedule(timers, MIN_HOLD_MS, reveal);
  }, [pathname, reveal]);

  if (!transition) return null;

  return (
    <div
      aria-hidden="true"
      className="route-transition"
      data-phase={transition.phase}
      data-art={transition.skin}
      style={{ "--rt-x": `${transition.x}px`, "--rt-y": `${transition.y}px` } as CSSProperties}
    >
      <TransitionArt {...transition} />
    </div>
  );
}
