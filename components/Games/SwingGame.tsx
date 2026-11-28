"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import {
  FIELD,
  START,
  STEP,
  STREET_Y,
  UNITS_PER_METRE,
  distance,
  newGame,
  step,
  targetHook,
  type Game,
  type GameEvent,
} from "@/lib/games/swing";
import { useBestScore } from "./useBestScore";
import { useFieldCanvas } from "./useFieldCanvas";

type Phase = "ready" | "playing" | "over";
type Colors = { red: string; blue: string; ink: string; muted: string; web: string; dark: boolean; font: string };
type Fx = {
  splats: { x: number; y: number; age: number }[];
  floats: { x: number; y: number; age: number }[];
  misses: { x: number; y: number; age: number }[];
  flash: number | null;
};

/** Where on screen the camera keeps the spider, and how far left it may look. */
const SCREEN_X = 120;
const CAMERA_MIN = -40;
const SPLAT_LIFE = 0.3;
const FLOAT_LIFE = 0.5;
const MISS_LIFE = 0.25;
const FLASH_LIFE = 0.4;
/** A marker on the street every this many metres. */
const MARK_EVERY = 50;

const newFx = (): Fx => ({ splats: [], floats: [], misses: [], flash: null });

const readColors = (): Colors => {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  return {
    red: v("--spider-red", "#e23b46"),
    blue: v("--spider-blue", "#4f7dff"),
    ink: v("--foreground", "#14161f"),
    muted: v("--muted-foreground", "#5a5f6e"),
    web: v("--web", "#2a3042"),
    dark: document.documentElement.classList.contains("dark"),
    font: getComputedStyle(document.body).fontFamily || "sans-serif",
  };
};

/** Stable pseudo-random number in [0, 1) for a building, window… */
function hash(n: number) {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

/** An endless row of buildings, scrolled by `offset`. */
function drawSkyline(ctx: CanvasRenderingContext2D, c: Colors, offset: number, layer: 0 | 1) {
  const slot = layer ? 58 : 44;
  const [low, high] = layer ? [40, 125] : [80, 175];
  const first = Math.floor(offset / slot) - 1;
  ctx.save();
  // Navy blocks at night (as in the page's skyline), faint grey by day.
  if (c.dark) ctx.fillStyle = layer ? "#172252" : "#0f1734";
  else {
    ctx.fillStyle = c.muted;
    ctx.globalAlpha = layer ? 0.16 : 0.08;
  }
  for (let i = first; i < first + FIELD.width / slot + 3; i++) {
    const seed = i * 7 + layer * 100003;
    const w = slot - 4 - hash(seed) * 12;
    const h = low + hash(seed + 1) * (high - low);
    const x = i * slot - offset;
    ctx.fillRect(x, FIELD.height - h, w, h);
  }
  if (layer) {
    // Lit windows on the near row.
    ctx.fillStyle = c.dark ? "#ffd66b" : c.ink;
    ctx.globalAlpha = c.dark ? 0.5 : 0.08;
    for (let i = first; i < first + FIELD.width / slot + 3; i++) {
      const seed = i * 7 + 100003;
      const w = slot - 4 - hash(seed) * 12;
      const h = low + hash(seed + 1) * (high - low);
      const x = i * slot - offset;
      for (let wy = FIELD.height - h + 7; wy < STREET_Y - 4; wy += 10) {
        for (let wx = x + 5; wx < x + w - 5; wx += 8) {
          if (hash(seed * 31 + wx * 7 + wy) < 0.22) ctx.fillRect(wx, wy, 3, 4);
        }
      }
    }
  }
  ctx.restore();
}

/** The spider: abdomen toward the strand when hanging, head first in flight. */
function drawSpider(ctx: CanvasRenderingContext2D, c: Colors, x: number, y: number, rot: number, time: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = c.ink;
  ctx.lineWidth = 1.3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const legs = [
    [-3, -3, -8, -7, -10, -12],
    [-3.5, -1, -9, -3, -12, -6],
    [-3.5, 1, -9, 2, -12, 6],
    [-3, 3, -7.5, 7, -9.5, 11],
  ];
  legs.forEach(([x1, y1, x2, y2, x3, y3], i) => {
    const wiggle = Math.sin(time * 14 + i * 1.7) * 1.2;
    for (const side of [1, -1]) {
      ctx.beginPath();
      ctx.moveTo(x1 * side, y1);
      ctx.lineTo(x2 * side, y2 + wiggle);
      ctx.lineTo(x3 * side, y3 + wiggle * 0.6);
      ctx.stroke();
    }
  });
  ctx.fillStyle = c.red;
  ctx.beginPath();
  ctx.ellipse(0, 4.5, 4.3, 5.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = c.blue;
  ctx.beginPath();
  ctx.arc(0, -3.2, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(-1.2, -3.8, 0.8, 0, Math.PI * 2);
  ctx.arc(1.2, -3.8, 0.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  c: Colors,
  game: Game,
  view: { cam: number; rot: number; time: number; best: number | null; showHint: boolean; hint: string },
  fx: Fx
) {
  const { cam, time } = view;

  if (c.dark) {
    ctx.save();
    ctx.fillStyle = "#f4f1df";
    ctx.globalAlpha = 0.1;
    ctx.beginPath();
    ctx.arc(300 - cam * 0.04, 46, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawSkyline(ctx, c, cam * 0.25, 0);
  drawSkyline(ctx, c, cam * 0.5, 1);

  // The street, with a marker every MARK_EVERY metres and a flag at your best.
  ctx.save();
  ctx.fillStyle = c.ink;
  ctx.globalAlpha = 0.1;
  ctx.fillRect(0, STREET_Y, FIELD.width, FIELD.height - STREET_Y);
  ctx.globalAlpha = 0.35;
  ctx.fillRect(0, STREET_Y, FIELD.width, 1);
  ctx.font = `600 8px ${c.font}`;
  ctx.textAlign = "center";
  ctx.fillStyle = c.muted;
  ctx.globalAlpha = 0.8;
  const unit = MARK_EVERY * UNITS_PER_METRE;
  for (let k = Math.max(1, Math.floor((cam - START.x) / unit)); ; k++) {
    const x = START.x + k * unit - cam;
    if (x > FIELD.width + 20) break;
    ctx.fillText(`${k * MARK_EVERY} m`, x, STREET_Y + 9);
  }
  if (view.best) {
    const x = START.x + view.best * UNITS_PER_METRE - cam;
    if (x > -10 && x < FIELD.width + 10) {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = c.red;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, STREET_Y);
      ctx.lineTo(x, STREET_Y - 22);
      ctx.stroke();
      ctx.fillStyle = c.red;
      ctx.beginPath();
      ctx.moveTo(x, STREET_Y - 22);
      ctx.lineTo(x + 10, STREET_Y - 18.5);
      ctx.lineTo(x, STREET_Y - 15);
      ctx.fill();
    }
  }
  ctx.restore();

  ctx.save();
  ctx.translate(-cam, 0);

  // Hooks, each on a cable from above; the one a press would catch is ringed.
  const target = game.started && !game.hook && !game.over ? targetHook(game) : null;
  for (const h of game.hooks) {
    if (h.x < cam - 20 || h.x > cam + FIELD.width + 20) continue;
    ctx.strokeStyle = c.muted;
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(h.x, -2);
    ctx.lineTo(h.x, h.y - 4);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = c.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(h.x, h.y, 3.6, 0, Math.PI * 2);
    ctx.stroke();
    if (h === target) {
      ctx.strokeStyle = c.red;
      ctx.lineWidth = 1.3;
      ctx.globalAlpha = 0.55 + Math.sin(time * 9) * 0.3;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(h.x, h.y, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }
  }

  // The strand.
  if (game.hook) {
    ctx.strokeStyle = c.web;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(game.pos.x, game.pos.y);
    ctx.lineTo(game.hook.x, game.hook.y);
    ctx.stroke();
  }

  // Splats where a strand sticks, strands that found nothing, "thwip"s.
  ctx.lineCap = "round";
  for (const s of fx.splats) {
    const k = s.age / SPLAT_LIFE;
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = c.web;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.moveTo(s.x + Math.cos(a) * 4, s.y + Math.sin(a) * 4);
      ctx.lineTo(s.x + Math.cos(a) * (6 + k * 6), s.y + Math.sin(a) * (6 + k * 6));
    }
    ctx.stroke();
  }
  for (const m of fx.misses) {
    ctx.globalAlpha = 1 - m.age / MISS_LIFE;
    ctx.strokeStyle = c.web;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x + 20, m.y - 30 + m.age * 40);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.font = `italic 900 10px ${c.font}`;
  ctx.textAlign = "center";
  ctx.fillStyle = c.red;
  for (const f of fx.floats) {
    ctx.globalAlpha = Math.max(0, 1 - f.age / FLOAT_LIFE);
    ctx.fillText("THWIP!", f.x, f.y - 12 - f.age * 18);
  }
  ctx.globalAlpha = 1;

  // Speed lines when flying fast.
  const speed = Math.hypot(game.vel.x, game.vel.y);
  if (!game.hook && speed > 300) {
    const ux = game.vel.x / speed;
    const uy = game.vel.y / speed;
    ctx.strokeStyle = c.muted;
    ctx.lineWidth = 1;
    ctx.globalAlpha = Math.min(0.6, (speed - 300) / 200);
    ctx.beginPath();
    for (const off of [-5, 0, 5]) {
      const sx = game.pos.x - ux * 12 - uy * off;
      const sy = game.pos.y - uy * 12 + ux * off;
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx - ux * (10 + Math.abs(off)), sy - uy * (10 + Math.abs(off)));
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  if (game.pos.y > -8) {
    drawSpider(ctx, c, game.pos.x, game.pos.y, view.rot, game.started ? time : 0);
  } else {
    // Above the top: a little arrow shows where it is.
    ctx.fillStyle = c.red;
    ctx.beginPath();
    ctx.moveTo(game.pos.x, 2);
    ctx.lineTo(game.pos.x + 5, 10);
    ctx.lineTo(game.pos.x - 5, 10);
    ctx.fill();
  }

  if (view.showHint) {
    ctx.font = `600 10px ${c.font}`;
    ctx.fillStyle = c.ink;
    ctx.globalAlpha = 0.55 + Math.sin(time * 5) * 0.35;
    ctx.fillText(view.hint, game.pos.x + 4, game.pos.y + 30);
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  if (fx.flash !== null) {
    ctx.save();
    ctx.globalAlpha = 0.2 * (1 - fx.flash / FLASH_LIFE);
    ctx.fillStyle = c.red;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.restore();
  }
}

/** Abdomen toward the hook when hanging; head along the velocity in flight. */
function spiderAngle(game: Game) {
  if (game.hook) return Math.atan2(game.hook.y - game.pos.y, game.hook.x - game.pos.x) - Math.PI / 2;
  if (Math.hypot(game.vel.x, game.vel.y) < 20) return 0;
  return Math.atan2(game.vel.y, game.vel.x) + Math.PI / 2;
}

const turnToward = (from: number, to: number, k: number) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return from + d * k;
};

export default function SwingGame() {
  const t = useTranslations("Games.spider");
  const tGames = useTranslations("Games");
  const { best, submit } = useBestScore("spider");
  const { wrapRef, canvasRef, context, ready } = useFieldCanvas(FIELD);
  const gameRef = useRef<Game>(newGame());
  const holding = useRef(false);
  const fx = useRef<Fx>(newFx());
  const view = useRef({ cam: CAMERA_MIN, rot: spiderAngle(gameRef.current) });
  const colors = useRef<Colors | null>(null);
  // Read by the draw loop, which shouldn't restart when these change.
  const bestRef = useRef(best);
  const hintRef = useRef("");
  const hint = t("hint");
  useEffect(() => {
    bestRef.current = best;
    hintRef.current = hint;
  }, [best, hint]);

  const [phase, setPhase] = useState<Phase>("ready");
  const [hud, setHud] = useState({ metres: 0, swings: 0 });

  const draw = useCallback(() => {
    const ctx = context();
    if (!ctx) return;
    const game = gameRef.current;
    drawScene(
      ctx,
      (colors.current ??= readColors()),
      game,
      {
        ...view.current,
        time: performance.now() / 1000,
        best: bestRef.current,
        showHint: !game.started && !game.over,
        hint: hintRef.current,
      },
      fx.current
    );
  }, [context]);

  useEffect(() => {
    if (phase !== "playing" && ready) draw();
  }, [phase, ready, draw]);

  const onEvents = useCallback(
    (events: GameEvent[]) => {
      const game = gameRef.current;
      for (const e of events) {
        if (e.type === "attach") {
          fx.current.splats.push({ x: e.hook.x, y: e.hook.y, age: 0 });
          fx.current.floats.push({ x: e.hook.x, y: e.hook.y, age: 0 });
        } else if (e.type === "miss") {
          fx.current.misses.push({ x: game.pos.x, y: game.pos.y, age: 0 });
        } else if (e.type === "over") {
          fx.current.flash = 0;
        }
      }
      setHud({ metres: distance(game), swings: game.swings });
      if (game.over) {
        holding.current = false;
        setPhase("over");
        submit(distance(game));
      }
    },
    [submit]
  );

  useEffect(() => {
    if (phase !== "playing") return;
    const game = gameRef.current;
    let last = performance.now();
    let pending = 0;
    let metres = distance(game);
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      pending += dt;
      const events: GameEvent[] = [];
      while (pending >= STEP && !game.over) {
        events.push(...step(game, holding.current));
        pending -= STEP;
      }

      const v = view.current;
      v.cam = Math.max(CAMERA_MIN, v.cam + (game.pos.x - SCREEN_X - v.cam) * Math.min(1, dt * 5));
      v.rot = turnToward(v.rot, spiderAngle(game), Math.min(1, dt * 12));
      const f = fx.current;
      f.splats = f.splats.filter((s) => (s.age += dt) < SPLAT_LIFE);
      f.floats = f.floats.filter((s) => (s.age += dt) < FLOAT_LIFE);
      f.misses = f.misses.filter((s) => (s.age += dt) < MISS_LIFE);
      if (f.flash !== null && (f.flash += dt) > FLASH_LIFE) f.flash = null;

      if (events.length) onEvents(events);
      else if (distance(game) !== metres) setHud({ metres: distance(game), swings: game.swings });
      metres = distance(game);
      draw();
      if (!game.over) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [phase, draw, onEvents]);

  useEffect(() => {
    if (phase !== "playing") return;
    const isWebKey = (e: KeyboardEvent) => e.key === " " || e.key === "ArrowUp" || e.key.toLowerCase() === "w";
    const onDown = (e: KeyboardEvent) => {
      if (!isWebKey(e)) return;
      e.preventDefault();
      holding.current = true;
    };
    const onUp = (e: KeyboardEvent) => {
      if (!isWebKey(e)) return;
      e.preventDefault();
      holding.current = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      holding.current = false;
    };
  }, [phase]);

  const start = () => {
    gameRef.current = newGame();
    fx.current = newFx();
    view.current = { cam: CAMERA_MIN, rot: spiderAngle(gameRef.current) };
    colors.current = readColors();
    holding.current = false;
    setHud({ metres: 0, swings: 0 });
    setPhase("playing");
  };

  const release = () => {
    holding.current = false;
  };

  return (
    <div>
      <p className="text-sm text-[color:var(--muted-foreground)] text-pretty">{t("intro")}</p>

      <div className="mx-auto mt-4 max-w-[480px]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold tabular" aria-live="off">
            {t("distance", { m: hud.metres })}
          </p>
          {best !== null && (
            <p className="text-xs font-medium tabular text-[color:var(--muted-foreground)]">
              {tGames("best", { score: t("distance", { m: best }) })}
            </p>
          )}
        </div>

        <div
          ref={wrapRef}
          className="relative mt-2 overflow-hidden rounded-xl border border-[color:var(--card-border)] bg-[color:var(--background)]"
        >
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("canvasLabel")}
            onPointerDown={(e) => {
              if (phase !== "playing") return;
              e.currentTarget.setPointerCapture(e.pointerId);
              holding.current = true;
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onContextMenu={(e) => e.preventDefault()}
            className="block w-full touch-none select-none"
            style={{ aspectRatio: `${FIELD.width} / ${FIELD.height}` }}
          />
          {phase !== "playing" && (
            <div className="absolute inset-0 grid place-items-center bg-[color:var(--background)]/80 p-6 text-center">
              <div aria-live="polite">
                {phase === "over" && (
                  <>
                    <p className="display text-2xl">{t("over")}</p>
                    <p className="mt-1 text-sm text-[color:var(--muted-foreground)] tabular">
                      {t("result", { m: hud.metres, n: hud.swings })}
                    </p>
                  </>
                )}
                {phase === "ready" && (
                  <p className="max-w-xs text-sm text-[color:var(--muted-foreground)] text-pretty">{t("controls")}</p>
                )}
                <button type="button" onClick={start} className="btn btn-primary mt-4">
                  {phase === "over" ? tGames("playAgain") : t("start")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
