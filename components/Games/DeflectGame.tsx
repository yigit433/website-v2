"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import { Gem } from "lucide-react";

import {
  CENTER,
  CORE_R,
  FIELD,
  GUARD_HALF,
  GUARD_R,
  LIVES,
  at,
  multiplier,
  newGame,
  update,
  type Game,
  type GameEvent,
  type Input,
} from "@/lib/games/deflect";
import { useBestScore } from "./useBestScore";
import { useFieldCanvas } from "./useFieldCanvas";

type Phase = "ready" | "playing" | "over";
type Spark = { x: number; y: number; vx: number; vy: number; age: number };
type Float = { text: string; x: number; y: number; age: number };
type Colors = { saber: string; core: string; ink: string; muted: string; bolt: string; font: string };

const SPARK_LIFE = 0.3;
const FLOAT_LIFE = 0.7;
const FLASH_LIFE = 0.35;
const BOLT_LENGTH = 14;

const readColors = (): Colors => {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  return {
    saber: v("--saber", "#ff2a2a"),
    core: v("--saber-core", "#fff4f4"),
    ink: v("--foreground", "#eceef2"),
    muted: v("--muted-foreground", "#9a9ea8"),
    bolt: "#ffb020",
    font: getComputedStyle(document.body).fontFamily || "sans-serif",
  };
};

function drawScene(
  ctx: CanvasRenderingContext2D,
  c: Colors,
  game: Game,
  fx: { sparks: Spark[]; floats: Float[]; flash: number | null }
) {
  // Guide ring where the blade circles.
  ctx.save();
  ctx.strokeStyle = c.muted;
  ctx.globalAlpha = 0.25;
  ctx.setLineDash([2, 5]);
  ctx.beginPath();
  ctx.arc(CENTER.x, CENTER.y, GUARD_R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Bolts: a short streak trailing behind the direction of travel.
  ctx.save();
  ctx.lineCap = "round";
  for (const b of game.bolts) {
    const head = at(b.angle, b.dist);
    const tail = at(b.angle, b.deflected ? b.dist - BOLT_LENGTH : b.dist + BOLT_LENGTH);
    ctx.strokeStyle = b.deflected ? c.saber : c.bolt;
    ctx.globalAlpha = b.deflected ? 0.7 : 0.35;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y);
    ctx.lineTo(head.x, head.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#fff7e6";
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  ctx.restore();

  // The crystal, cracked once per hit taken.
  ctx.save();
  ctx.translate(CENTER.x, CENTER.y);
  ctx.shadowColor = c.saber;
  ctx.shadowBlur = 12;
  ctx.fillStyle = fx.flash !== null ? c.core : c.saber;
  ctx.beginPath();
  ctx.moveTo(0, -CORE_R);
  ctx.lineTo(CORE_R * 0.7, -CORE_R * 0.2);
  ctx.lineTo(0, CORE_R);
  ctx.lineTo(-CORE_R * 0.7, -CORE_R * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 0.9;
  const cracks = [
    [-2, -8, 2, -1, -1, 5],
    [4, -4, 0, 1, 3, 7],
  ];
  for (const crack of cracks.slice(0, LIVES - game.lives)) {
    ctx.beginPath();
    ctx.moveTo(crack[0], crack[1]);
    ctx.lineTo(crack[2], crack[3]);
    ctx.lineTo(crack[4], crack[5]);
    ctx.stroke();
  }
  ctx.restore();

  // The blade: a chord across the arc it guards, with a hilt at one end.
  const a = at(game.guard - GUARD_HALF, GUARD_R);
  const b = at(game.guard + GUARD_HALF, GUARD_R);
  const ux = (b.x - a.x) / Math.hypot(b.x - a.x, b.y - a.y);
  const uy = (b.y - a.y) / Math.hypot(b.x - a.x, b.y - a.y);
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "#7c818b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(a.x - ux * 10, a.y - uy * 10);
  ctx.lineTo(a.x, a.y);
  ctx.stroke();
  ctx.shadowColor = c.saber;
  ctx.shadowBlur = 14;
  ctx.strokeStyle = c.saber;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  ctx.strokeStyle = c.core;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();

  // Sparks and score pop-ups.
  ctx.save();
  ctx.strokeStyle = c.core;
  ctx.lineWidth = 1.2;
  for (const s of fx.sparks) {
    ctx.globalAlpha = 1 - s.age / SPARK_LIFE;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.vx * 0.03, s.y - s.vy * 0.03);
    ctx.stroke();
  }
  ctx.textAlign = "center";
  ctx.font = `700 12px ${c.font}`;
  ctx.fillStyle = c.ink;
  for (const f of fx.floats) {
    ctx.globalAlpha = Math.max(0, 1 - f.age / FLOAT_LIFE);
    ctx.fillText(f.text, f.x, f.y - f.age * 26);
  }
  ctx.restore();

  if (fx.flash !== null) {
    ctx.save();
    ctx.globalAlpha = 0.18 * (1 - fx.flash / FLASH_LIFE);
    ctx.fillStyle = c.saber;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.restore();
  }
}

export default function DeflectGame() {
  const t = useTranslations("Games.sith");
  const tGames = useTranslations("Games");
  const { best, submit } = useBestScore("sith");
  const { wrapRef, canvasRef, context, toField, ready } = useFieldCanvas(FIELD);
  const gameRef = useRef<Game>(newGame());
  const input = useRef<Input>({ turn: 0, target: null });
  const keys = useRef({ left: false, right: false });
  const fx = useRef<{ sparks: Spark[]; floats: Float[]; flash: number | null }>({ sparks: [], floats: [], flash: null });
  const colors = useRef<Colors | null>(null);

  const [phase, setPhase] = useState<Phase>("ready");
  const [hud, setHud] = useState({ score: 0, lives: LIVES, streak: 0, deflected: 0 });
  const syncHud = useCallback(() => {
    const g = gameRef.current;
    setHud({ score: g.score, lives: g.lives, streak: g.streak, deflected: g.deflected });
  }, []);

  const draw = useCallback(() => {
    const ctx = context();
    if (!ctx) return;
    drawScene(ctx, (colors.current ??= readColors()), gameRef.current, fx.current);
  }, [context]);

  useEffect(() => {
    if (phase !== "playing" && ready) draw();
  }, [phase, ready, draw]);

  const onEvents = useCallback(
    (events: GameEvent[]) => {
      const g = gameRef.current;
      for (const e of events) {
        if (e.type === "deflect") {
          const p = at(e.angle, GUARD_R);
          for (let i = 0; i < 6; i++) {
            const dir = e.angle + (Math.random() - 0.5) * 1.6;
            const speed = 90 + Math.random() * 90;
            fx.current.sparks.push({ x: p.x, y: p.y, vx: Math.cos(dir) * speed, vy: Math.sin(dir) * speed, age: 0 });
          }
          const label = multiplier(e.streak) > 1 ? `+${e.points} ×${multiplier(e.streak)}` : `+${e.points}`;
          const out = at(e.angle, GUARD_R + 22);
          fx.current.floats.push({ text: label, x: out.x, y: out.y, age: 0 });
        }
        if (e.type === "hit") fx.current.flash = 0;
      }
      syncHud();
      if (g.over) {
        setPhase("over");
        submit(g.score);
      }
    },
    [submit, syncHud]
  );

  useEffect(() => {
    if (phase !== "playing") return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = keys.current;
      input.current.turn = k.right === k.left ? 0 : k.right ? 1 : -1;
      const events = update(gameRef.current, dt, input.current);
      const f = fx.current;
      f.sparks = f.sparks.filter((s) => {
        s.age += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        return s.age < SPARK_LIFE;
      });
      f.floats = f.floats.filter((x) => (x.age += dt) < FLOAT_LIFE);
      if (f.flash !== null && (f.flash += dt) > FLASH_LIFE) f.flash = null;
      if (events.length) onEvents(events);
      draw();
      if (!gameRef.current.over) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [phase, draw, onEvents]);

  useEffect(() => {
    if (phase !== "playing") return;
    const set = (e: KeyboardEvent, down: boolean) => {
      const key = e.key.toLowerCase();
      if (key === "arrowleft" || key === "a") keys.current.left = down;
      else if (key === "arrowright" || key === "d") keys.current.right = down;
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
      keys.current = { left: false, right: false };
      input.current = { turn: 0, target: null };
    };
  }, [phase]);

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = toField(e);
    if (Math.hypot(p.x - CENTER.x, p.y - CENTER.y) > 4) {
      input.current.target = Math.atan2(p.y - CENTER.y, p.x - CENTER.x);
    }
  };

  const start = () => {
    gameRef.current = newGame();
    fx.current = { sparks: [], floats: [], flash: null };
    colors.current = readColors();
    syncHud();
    setPhase("playing");
  };

  const combo = multiplier(hud.streak);

  return (
    <div>
      <p className="text-sm text-[color:var(--muted-foreground)] text-pretty">{t("intro")}</p>

      <div className="mx-auto mt-4 max-w-[480px]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-0.5" role="img" aria-label={t("lives", { n: hud.lives })}>
            {Array.from({ length: LIVES }, (_, i) => (
              <Gem
                key={i}
                aria-hidden="true"
                className={`w-4 h-4 ${i < hud.lives ? "text-[color:var(--accent)]" : "text-[color:var(--muted-foreground)] opacity-30"}`}
              />
            ))}
          </div>
          <p className="text-xs font-medium tabular text-[color:var(--muted-foreground)]" aria-live="polite">
            {combo > 1 && <span className="mr-2 font-semibold text-[color:var(--accent)]">{t("combo", { n: combo })}</span>}
            {t("score", { score: hud.score })}
            {best !== null && ` · ${tGames("best", { score: best })}`}
          </p>
        </div>

        <div
          ref={wrapRef}
          className="relative mt-2 overflow-hidden rounded-xl border border-[color:var(--card-border)] bg-[color:var(--background)]"
        >
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("canvasLabel")}
            onPointerMove={aim}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              aim(e);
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
                      {t("result", { score: hud.score, n: hud.deflected })}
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
