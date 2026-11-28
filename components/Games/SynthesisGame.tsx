"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import { FlaskConical } from "lucide-react";

import { element } from "@/lib/games/elements";
import {
  BONUS,
  FIELD,
  FLASK,
  LIVES,
  MOLECULES,
  TILE,
  formula,
  newGame,
  progress,
  update,
  type Game,
  type GameEvent,
  type Input,
} from "@/lib/games/synthesis";
import HazardStripe from "@/components/Theme/HazardStripe";
import { useBestScore } from "./useBestScore";

type Phase = "ready" | "playing" | "over";
type Float = { text: string; x: number; y: number; age: number; color: string };
type Colors = { accent: string; ink: string; muted: string; bad: string; gold: string; font: string };

const FLOAT_LIFE = 0.8;
const FLASH_LIFE = 0.3;

const readColors = (): Colors => {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  return {
    accent: v("--accent", "#6fd877"),
    ink: v("--foreground", "#e6edf3"),
    muted: v("--muted-foreground", "#8b98a9"),
    bad: "#e5484d",
    gold: "#f2c14e",
    font: getComputedStyle(document.body).fontFamily || "sans-serif",
  };
};

/** A periodic-table tile: atomic number in the corner, symbol in the middle. */
function drawTile(ctx: CanvasRenderingContext2D, c: Colors, x: number, y: number, symbol: string, bonus: boolean) {
  const half = TILE / 2;
  const number = bonus ? BONUS.number : (element(symbol)?.number ?? 0);
  ctx.beginPath();
  ctx.roundRect(x - half, y - half, TILE, TILE, 5);
  ctx.globalAlpha = bonus ? 0.9 : 0.16;
  ctx.fillStyle = bonus ? c.gold : c.accent;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = bonus ? "#a8781a" : c.accent;
  ctx.stroke();
  ctx.fillStyle = bonus ? "#3a2a05" : c.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 14px ${c.font}`;
  ctx.fillText(symbol, x, y + 2);
  ctx.textAlign = "left";
  ctx.font = `500 7px ${c.font}`;
  ctx.globalAlpha = 0.75;
  ctx.fillText(String(number), x - half + 3, y - half + 6);
  ctx.globalAlpha = 1;
}

/** An Erlenmeyer flask, filled as far as the recipe has got. */
function drawFlask(ctx: CanvasRenderingContext2D, c: Colors, x: number, fill: number, flash: string | null, time: number) {
  const mouth = FLASK.mouthY;
  const neck = 9;
  const base = FIELD.height - 6;
  const body = new Path2D();
  body.moveTo(x - neck, mouth);
  body.lineTo(x - neck, mouth + 14);
  body.lineTo(x - FLASK.halfWidth, base - 4);
  body.quadraticCurveTo(x - FLASK.halfWidth, base, x - FLASK.halfWidth + 4, base);
  body.lineTo(x + FLASK.halfWidth - 4, base);
  body.quadraticCurveTo(x + FLASK.halfWidth, base, x + FLASK.halfWidth, base - 4);
  body.lineTo(x + neck, mouth + 14);
  body.lineTo(x + neck, mouth);

  if (fill > 0) {
    ctx.save();
    ctx.clip(body);
    const top = base - (base - mouth - 14) * fill;
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = c.accent;
    ctx.fillRect(x - FLASK.halfWidth, top, FLASK.halfWidth * 2, base - top);
    // A few bubbles rising through the liquid.
    ctx.globalAlpha = 0.8;
    for (let i = 0; i < 3; i++) {
      const by = base - (((time * 22 + i * 13) % Math.max(1, base - top)) || 0);
      ctx.beginPath();
      ctx.arc(x - 10 + i * 10, by, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.lineWidth = 2;
  ctx.strokeStyle = flash ?? c.ink;
  ctx.stroke(body);
  ctx.beginPath();
  ctx.moveTo(x - neck - 3, mouth);
  ctx.lineTo(x + neck + 3, mouth);
  ctx.stroke();
}

export default function SynthesisGame() {
  const t = useTranslations("Games.chem");
  const tGames = useTranslations("Games");
  const { best, submit } = useBestScore("chem-synthesis");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Game>(newGame());
  const input = useRef<Input>({ left: false, right: false, target: null });
  const fx = useRef<{ floats: Float[]; flash: { color: string; age: number } | null; time: number }>({
    floats: [],
    flash: null,
    time: 0,
  });
  const colors = useRef<Colors | null>(null);

  const [phase, setPhase] = useState<Phase>("ready");
  const [width, setWidth] = useState(0);
  // What the HUD shows; refreshed on game events, not every frame.
  const [hud, setHud] = useState(() => ({ made: 0, score: 0, lives: LIVES, filled: {} as Record<string, number> }));
  const syncHud = useCallback(() => {
    const g = gameRef.current;
    setHud({ made: g.made, score: g.score, lives: g.lives, filled: { ...g.filled } });
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !width) return;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.round(width * dpr);
    const h = Math.round(((width * FIELD.height) / FIELD.width) * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = (colors.current ??= readColors());
    const game = gameRef.current;
    const { floats, flash, time } = fx.current;

    ctx.setTransform(w / FIELD.width, 0, 0, w / FIELD.width, 0, 0);
    ctx.clearRect(0, 0, FIELD.width, FIELD.height);
    for (const atom of game.atoms) drawTile(ctx, c, atom.x, atom.y, atom.symbol, atom.bonus);
    drawFlask(ctx, c, game.flaskX, progress(game), flash ? flash.color : null, time);

    ctx.textAlign = "center";
    for (const f of floats) {
      ctx.globalAlpha = Math.max(0, 1 - f.age / FLOAT_LIFE);
      ctx.fillStyle = f.color;
      ctx.font = `700 13px ${c.font}`;
      ctx.fillText(f.text, f.x, f.y - f.age * 30);
    }
    ctx.globalAlpha = 1;
  }, [width]);

  // Still frames (before the start and after game over).
  useEffect(() => {
    if (phase !== "playing") draw();
  }, [phase, draw]);

  const onEvents = useCallback(
    (events: GameEvent[]) => {
      const c = (colors.current ??= readColors());
      const g = gameRef.current;
      const fly = (text: string, x: number, color: string) =>
        fx.current.floats.push({ text, x, y: FLASK.mouthY - 12, age: 0, color });
      for (const e of events) {
        if (e.type === "catch") fly(`+${e.points}`, g.flaskX, c.accent);
        if (e.type === "bonus") {
          fly(t("bonus", { points: e.points }), g.flaskX, c.gold);
          fx.current.flash = { color: c.gold, age: 0 };
        }
        if (e.type === "wrong") {
          fly(e.symbol, g.flaskX, c.bad);
          fx.current.flash = { color: c.bad, age: 0 };
        }
        if (e.type === "complete") {
          fx.current.floats.push({
            text: t("complete", { formula: formula(e.molecule), points: e.points }),
            x: FIELD.width / 2,
            y: FIELD.height / 2,
            age: 0,
            color: c.accent,
          });
          fx.current.flash = { color: c.accent, age: 0 };
        }
      }
      syncHud();
      if (g.over) {
        setPhase("over");
        submit(g.score);
      }
    },
    [t, submit, syncHud]
  );

  // The game loop runs only while playing.
  useEffect(() => {
    if (phase !== "playing") return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const events = update(gameRef.current, dt, input.current);
      const f = fx.current;
      f.time += dt;
      f.floats = f.floats.filter((x) => (x.age += dt) < FLOAT_LIFE);
      if (f.flash && (f.flash.age += dt) > FLASH_LIFE) f.flash = null;
      if (events.length) onEvents(events);
      draw();
      if (!gameRef.current.over) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [phase, draw, onEvents]);

  // Arrow keys / A–D while playing.
  useEffect(() => {
    if (phase !== "playing") return;
    const set = (e: KeyboardEvent, down: boolean) => {
      const key = e.key.toLowerCase();
      if (key === "arrowleft" || key === "a") input.current.left = down;
      else if (key === "arrowright" || key === "d") input.current.right = down;
      else return;
      e.preventDefault();
      if (down) input.current.target = null;
    };
    const onDown = (e: KeyboardEvent) => set(e, true);
    const onUp = (e: KeyboardEvent) => set(e, false);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      input.current = { left: false, right: false, target: null };
    };
  }, [phase]);

  const pointTo = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    input.current.target = ((e.clientX - rect.left) / rect.width) * FIELD.width;
  };

  const start = () => {
    gameRef.current = newGame();
    fx.current = { floats: [], flash: null, time: 0 };
    colors.current = readColors();
    syncHud();
    setPhase("playing");
  };

  const current = MOLECULES[hud.made % MOLECULES.length];

  return (
    <div>
      <p className="text-sm text-[color:var(--muted-foreground)] text-pretty">{t("intro")}</p>

      <div className="mx-auto mt-4 max-w-[480px]">
        {/* HUD: the recipe and how far it's got, lives and score. */}
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0" aria-live="polite">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
              {t("target", { n: hud.made + 1 })}
            </p>
            <p className="mt-0.5 flex items-baseline gap-2">
              <span className="display text-2xl tabular">{formula(current)}</span>
              <span className="truncate text-sm text-[color:var(--muted-foreground)]">
                {t(`molecules.${current.id}`)}
              </span>
            </p>
          </div>
          <div className="shrink-0 text-right">
            <div className="flex justify-end gap-0.5" role="img" aria-label={t("lives", { n: hud.lives })}>
              {Array.from({ length: LIVES }, (_, i) => (
                <FlaskConical
                  key={i}
                  aria-hidden="true"
                  className={`w-4 h-4 ${i < hud.lives ? "text-[color:var(--accent)]" : "text-[color:var(--muted-foreground)] opacity-30"}`}
                />
              ))}
            </div>
            <p className="mt-1 text-xs font-medium tabular text-[color:var(--muted-foreground)]">
              {t("score", { score: hud.score })}
              {best !== null && ` · ${tGames("best", { score: best })}`}
            </p>
          </div>
        </div>
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={t("target", { n: hud.made + 1 })}>
          {current.parts.map(([symbol, count]) => {
            const have = Math.min(count, hud.filled[symbol] ?? 0);
            return (
              <li
                key={symbol}
                className={`rounded-md border px-2 py-0.5 text-xs font-semibold tabular ${
                  have === count
                    ? "border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--accent)]"
                    : "border-[color:var(--card-border)] text-[color:var(--foreground)]"
                }`}
              >
                {symbol} {have}/{count}
              </li>
            );
          })}
        </ul>

        <div
          ref={wrapRef}
          className="relative mt-3 overflow-hidden rounded-xl border border-[color:var(--card-border)] bg-[color:var(--background)]"
        >
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("canvasLabel")}
            onPointerMove={pointTo}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              pointTo(e);
            }}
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
                      {t("result", { score: hud.score, n: hud.made })}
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
          <HazardStripe className="block h-1.5 w-full rounded-none" />
        </div>
      </div>
    </div>
  );
}
