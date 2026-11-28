"use client";

import { useEffect, useRef, useState } from "react";

import { seeded, splatterShapes } from "./random";
import PaintedSmiley from "./PaintedSmiley";
import BubbleBurst from "./BubbleBurst";
import Portal from "./Portal";
import SpiderWeb from "./SpiderWeb";

type Mark = {
  id: number;
  x: number;
  y: number;
  seed: number;
  rot: number;
  kind: "splatter" | "smiley" | "bubbles" | "portal" | "slash" | "web";
};

const KIND_BY_SKIN: Record<string, Mark["kind"]> = {
  blood: "splatter",
  mentalist: "smiley",
  chem: "bubbles",
  portal: "portal",
  sith: "slash",
  spider: "web",
};

const LIFETIME_MS = 1100;
const MAX_MARKS = 6;

/**
 * Leaves a short-lived mark wherever the visitor clicks, depending on the
 * active skin: a blood splatter (Dexter), a painted smiley (The Mentalist) or
 * a puff of bubbles drifting upwards (Breaking Bad), a tiny portal that
 * opens and snaps shut (Rick and Morty), a blade slash (Star Wars) or a
 * little web splatting open (Spider-Man).
 * Nothing happens on the Classic skin or for users who prefer reduced motion.
 */
export default function ClickSplatter() {
  const [marks, setMarks] = useState<Mark[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerDown = (e: PointerEvent) => {
      if (reduced.matches || e.button !== 0) return;
      const kind = KIND_BY_SKIN[document.documentElement.dataset.skin ?? ""];
      if (!kind) return;

      const id = nextId.current++;
      const mark: Mark = {
        id,
        kind,
        x: e.clientX,
        y: e.clientY,
        seed: Math.floor(Math.random() * 1e9),
        rot:
          kind === "splatter"
            ? Math.floor(Math.random() * 360)
            : kind === "slash"
              ? (Math.random() < 0.5 ? -1 : 1) * (25 + Math.floor(Math.random() * 30))
              : Math.floor(Math.random() * 30) - 15,
      };
      setMarks((prev) => [...prev.slice(-(MAX_MARKS - 1)), mark]);
      window.setTimeout(() => {
        setMarks((prev) => prev.filter((m) => m.id !== id));
      }, LIFETIME_MS);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <>
      {marks.map((m) => {
        const style = { left: m.x, top: m.y, ["--rot" as string]: `${m.rot}deg` };

        if (m.kind === "slash") {
          return <div key={m.id} aria-hidden="true" className="click-slash" style={style} />;
        }

        if (m.kind === "web") {
          return (
            <div key={m.id} aria-hidden="true" className="click-web spider-web w-14" style={style}>
              <SpiderWeb seed={m.seed} spokes={8} rings={4} strokeWidth={1.5} className="w-full" />
            </div>
          );
        }

        if (m.kind === "portal") {
          return (
            <div key={m.id} aria-hidden="true" className="click-portal w-16" style={style}>
              <Portal seed={m.seed} arms={4} className="w-full" />
            </div>
          );
        }

        if (m.kind === "bubbles") {
          return (
            <div key={m.id} aria-hidden="true" className="click-bubbles w-16" style={style}>
              <BubbleBurst seed={m.seed} className="w-full" />
            </div>
          );
        }

        if (m.kind === "smiley") {
          return (
            <div key={m.id} aria-hidden="true" className="click-splatter w-12" style={style}>
              <PaintedSmiley seed={m.seed} drips={false} className="w-full" />
            </div>
          );
        }

        const { main, drops, tails } = splatterShapes(seeded(m.seed), 60, 60, 13);
        return (
          <svg
            key={m.id}
            aria-hidden="true"
            className="click-splatter"
            width="120"
            height="120"
            viewBox="0 0 120 120"
            style={style}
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
