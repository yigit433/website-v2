"use client";

import { useEffect, useRef, useState } from "react";

import { seeded, splatterShapes } from "./random";

type Splat = { id: number; x: number; y: number; seed: number; rot: number };

const LIFETIME_MS = 1100;
const MAX_SPLATS = 6;

/**
 * Leaves a short-lived blood splatter wherever the visitor clicks.
 * Disabled for users who prefer reduced motion; never blocks clicks.
 */
export default function ClickSplatter() {
  const [splats, setSplats] = useState<Splat[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerDown = (e: PointerEvent) => {
      if (reduced.matches || e.button !== 0) return;
      const id = nextId.current++;
      const splat: Splat = {
        id,
        x: e.clientX,
        y: e.clientY,
        seed: Math.floor(Math.random() * 1e9),
        rot: Math.floor(Math.random() * 360),
      };
      setSplats((prev) => [...prev.slice(-(MAX_SPLATS - 1)), splat]);
      window.setTimeout(() => {
        setSplats((prev) => prev.filter((s) => s.id !== id));
      }, LIFETIME_MS);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <>
      {splats.map((s) => {
        const { main, drops, tails } = splatterShapes(seeded(s.seed), 60, 60, 13);
        return (
          <svg
            key={s.id}
            aria-hidden="true"
            className="click-splatter"
            width="120"
            height="120"
            viewBox="0 0 120 120"
            style={{ left: s.x, top: s.y, ["--rot" as string]: `${s.rot}deg` }}
          >
            <g style={{ fill: "var(--blood-bright)" }}>
              <path d={main} />
              {tails.map((t, i) => (
                <ellipse
                  key={i}
                  cx={t.cx}
                  cy={t.cy}
                  rx={t.rx}
                  ry={t.ry}
                  transform={`rotate(${t.rot} ${t.cx} ${t.cy})`}
                />
              ))}
              {drops.map((d, i) => (
                <circle key={i} cx={d.cx} cy={d.cy} r={d.r} />
              ))}
            </g>
          </svg>
        );
      })}
    </>
  );
}
