"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useTranslations } from "next-intl";

import {
  BALL_R,
  FIELD,
  LEVELS,
  PORTAL_R,
  STEP,
  clampTo,
  inRect,
  levelPoints,
  previewPath,
  startSim,
  step,
  type Exit,
  type Level,
  type Outcome,
  type Sim,
  type Vec,
} from "@/lib/games/portal";
import { useBestScore } from "./useBestScore";

type Phase = "aim" | "flying" | "result" | "done";

/** Start in the middle of the zone, pointing at the goal. */
const defaultExit = (level: Level): Exit => {
  const x = level.zone.x + level.zone.w / 2;
  const y = level.zone.y + level.zone.h / 2;
  return { x, y, angle: Math.atan2(level.goal.y - y, level.goal.x - x) };
};

const cssVar = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

function draw(canvas: HTMLCanvasElement, level: Level, exit: Exit, ball: Vec | null, aiming: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const scale = canvas.width / FIELD.width;
  const green = cssVar("--portal", "#97ce4c");
  const bright = cssVar("--portal-bright", "#c9f76a");
  const cyan = cssVar("--portal-cyan", "#44c8e8");
  const ink = cssVar("--foreground", "#e6edf3");
  const muted = cssVar("--muted-foreground", "#8b98a9");

  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);

  // Zone where the exit portal may go.
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = green;
  ctx.fillRect(level.zone.x, level.zone.y, level.zone.w, level.zone.h);
  ctx.globalAlpha = 0.7;
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = green;
  ctx.lineWidth = 1;
  ctx.strokeRect(level.zone.x, level.zone.y, level.zone.w, level.zone.h);
  ctx.restore();

  // Rocks.
  ctx.save();
  for (const r of level.rocks) {
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 4);
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = muted;
    ctx.fill();
    ctx.globalAlpha = 0.6;
    ctx.strokeStyle = muted;
    ctx.stroke();
  }
  ctx.restore();

  // Goal: target rings.
  ctx.save();
  ctx.strokeStyle = cyan;
  ctx.lineWidth = 1.5;
  for (const f of [1, 0.6]) {
    ctx.beginPath();
    ctx.arc(level.goal.x, level.goal.y, level.goal.r * f, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = cyan;
  ctx.beginPath();
  ctx.arc(level.goal.x, level.goal.y, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Drop marker above the entry portal.
  ctx.save();
  ctx.strokeStyle = muted;
  ctx.globalAlpha = 0.6;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  ctx.moveTo(level.entry.x, 0);
  ctx.lineTo(level.entry.x, level.entry.y - PORTAL_R);
  ctx.stroke();
  ctx.restore();

  const portal = (at: Vec, rotation: number, rx: number, ry: number, fill: string) => {
    ctx.save();
    ctx.translate(at.x, at.y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2;
    ctx.strokeStyle = bright;
    ctx.stroke();
    ctx.restore();
  };
  // Entry lies flat (the ball drops in); the exit faces where it's aimed.
  portal(level.entry, 0, PORTAL_R, PORTAL_R * 0.45, green);
  portal(exit, exit.angle, PORTAL_R * 0.45, PORTAL_R, cyan);

  if (aiming) {
    ctx.save();
    ctx.fillStyle = ink;
    for (const [i, p] of previewPath(level, exit).entries()) {
      ctx.globalAlpha = 0.9 - i * 0.12;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (ball) {
    ctx.save();
    ctx.shadowColor = bright;
    ctx.shadowBlur = 8;
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, BALL_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export default function PortalShot() {
  const t = useTranslations("Games.portal");
  const tGames = useTranslations("Games");
  const { best, submit } = useBestScore("portal");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const simRef = useRef<Sim | null>(null);

  const [levelIndex, setLevelIndex] = useState(0);
  const [exit, setExit] = useState<Exit>(() => defaultExit(LEVELS[0]));
  const [phase, setPhase] = useState<Phase>("aim");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [misses, setMisses] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [width, setWidth] = useState(0);

  const level = LEVELS[levelIndex];
  const total = scores.reduce((a, s) => a + s, 0);
  const max = LEVELS.length * 100;

  // Size the canvas to its box, sharp on high-DPI screens.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  const render = useCallback(
    (ball: Vec | null) => {
      const canvas = canvasRef.current;
      if (!canvas || !width) return;
      const dpr = window.devicePixelRatio || 1;
      const w = Math.round(width * dpr);
      const h = Math.round(((width * FIELD.height) / FIELD.width) * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw(canvas, level, exit, ball, phase === "aim");
    },
    [width, level, exit, phase]
  );

  // Still frames: redraw whenever something changes while not flying.
  useEffect(() => {
    if (phase !== "flying") render(simRef.current && phase === "result" ? simRef.current.pos : null);
  }, [render, phase]);

  // The flight: fixed physics steps, drawn once per animation frame.
  useEffect(() => {
    if (phase !== "flying") return;
    const sim = startSim(level);
    simRef.current = sim;
    let last = performance.now();
    let carry = 0;
    let frame = requestAnimationFrame(function tick(now) {
      carry += Math.min(0.05, (now - last) / 1000);
      last = now;
      while (carry >= STEP && !sim.outcome) {
        step(sim, level, exit);
        carry -= STEP;
      }
      render(sim.pos);
      if (sim.outcome) {
        setOutcome(sim.outcome);
        setPhase("result");
        if (sim.outcome === "goal") setScores((s) => [...s, levelPoints(misses)]);
        else setMisses((m) => m + 1);
        return;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps -- a flight uses the level and exit it started with

  const toField = (e: PointerEvent<HTMLCanvasElement>): Vec => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * FIELD.width,
      y: ((e.clientY - rect.top) / rect.height) * FIELD.height,
    };
  };

  const aimAt = (p: Vec) =>
    setExit((ex) => (Math.hypot(p.x - ex.x, p.y - ex.y) > 6 ? { ...ex, angle: Math.atan2(p.y - ex.y, p.x - ex.x) } : ex));

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (phase !== "aim") return;
    const p = toField(e);
    e.currentTarget.setPointerCapture(e.pointerId);
    // In the zone: move the portal (then drag to aim). Elsewhere: aim at the point.
    if (inRect(p, level.zone)) {
      setExit((ex) => ({ ...ex, ...clampTo(p, level.zone) }));
      dragging.current = true;
    } else {
      aimAt(p);
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (phase === "aim" && dragging.current) aimAt(toField(e));
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const launch = () => {
    if (phase === "aim") setPhase("flying");
  };

  const onKey = (e: KeyboardEvent<HTMLCanvasElement>) => {
    if (phase !== "aim") return;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-4, 0],
      ArrowRight: [4, 0],
      ArrowUp: [0, -4],
      ArrowDown: [0, 4],
    };
    const turn: Record<string, number> = { a: -1, q: -1, d: 1, e: 1 };
    if (moves[e.key]) {
      e.preventDefault();
      const [dx, dy] = moves[e.key];
      setExit((ex) => ({ ...ex, ...clampTo({ x: ex.x + dx, y: ex.y + dy }, level.zone) }));
    } else if (turn[e.key.toLowerCase()]) {
      e.preventDefault();
      setExit((ex) => ({ ...ex, angle: ex.angle + (turn[e.key.toLowerCase()] * 3 * Math.PI) / 180 }));
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      launch();
    }
  };

  const retry = () => {
    setOutcome(null);
    setPhase("aim");
  };

  const nextLevel = () => {
    const i = levelIndex + 1;
    if (i >= LEVELS.length) {
      setPhase("done");
      submit(total);
      return;
    }
    setLevelIndex(i);
    setExit(defaultExit(LEVELS[i]));
    setMisses(0);
    setOutcome(null);
    setPhase("aim");
  };

  const restart = () => {
    setLevelIndex(0);
    setExit(defaultExit(LEVELS[0]));
    setMisses(0);
    setScores([]);
    setOutcome(null);
    simRef.current = null;
    setPhase("aim");
  };

  return (
    <div>
      <p className="text-sm text-[color:var(--muted-foreground)] text-pretty">{t("intro")}</p>

      <div className="mt-4 flex items-center justify-between text-xs font-medium text-[color:var(--muted-foreground)] tabular">
        <span>{phase === "done" ? t("done") : t("level", { n: levelIndex + 1, total: LEVELS.length })}</span>
        <span>
          {t("total", { score: total, max })}
          {best !== null && ` · ${tGames("best", { score: best })}`}
        </span>
      </div>

      <div
        ref={wrapRef}
        className="mt-2 overflow-hidden rounded-xl border border-[color:var(--card-border)] bg-[color:var(--background-elevated)]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={t("canvasLabel")}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKey}
          className={`block w-full touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-ring)] ${
            phase === "aim" ? "cursor-crosshair" : ""
          }`}
          style={{ aspectRatio: `${FIELD.width} / ${FIELD.height}` }}
        />
      </div>

      <div className="mt-4 min-h-10 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
        {phase === "done" ? (
          <>
            <p className="text-sm font-semibold">{t("total", { score: total, max })}</p>
            <button type="button" onClick={restart} className="btn btn-primary">
              {tGames("playAgain")}
            </button>
          </>
        ) : phase === "result" && outcome ? (
          <>
            <p className="text-sm">
              {outcome === "goal" ? (
                <span className="font-semibold text-[color:var(--accent)]">
                  {t("success", { points: scores[scores.length - 1] ?? 0 })}
                </span>
              ) : (
                t(outcome)
              )}
            </p>
            {outcome === "goal" ? (
              <button type="button" onClick={nextLevel} className="btn btn-primary">
                {levelIndex + 1 >= LEVELS.length ? t("finish") : t("next")}
              </button>
            ) : (
              <button type="button" onClick={retry} className="btn btn-primary">
                {t("retry")}
              </button>
            )}
          </>
        ) : (
          <>
            <p className="text-xs text-[color:var(--muted-foreground)]">{t("keyboard")}</p>
            <button type="button" onClick={launch} disabled={phase !== "aim"} className="btn btn-primary">
              {t("launch")}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
