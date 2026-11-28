"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { useTranslations } from "next-intl";

import {
  ROUNDS,
  WALL,
  distance,
  makeRound,
  meanAndSd,
  scoreGuess,
  type Point,
  type Stain,
} from "@/lib/games/spatter";
import { useBestScore } from "./useBestScore";

const deg = (rad: number) => (rad * 180) / Math.PI;

/** One stain: an ellipse along its flight with a tail and a satellite drop. */
function StainShape({ stain }: { stain: Stain }) {
  const { width: b, length: a } = stain;
  const tail = a * 0.9 + 3;
  return (
    <g transform={`translate(${stain.x} ${stain.y}) rotate(${deg(stain.direction)})`} fill="var(--blood)">
      <ellipse rx={a} ry={b} />
      <path d={`M${a * 0.6} ${-b * 0.5} Q${a + tail * 0.5} ${-b * 0.18} ${a + tail} 0 Q${a + tail * 0.5} ${b * 0.18} ${a * 0.6} ${b * 0.5}Z`} />
      <circle cx={a + tail + 3.5} r={Math.max(0.9, b * 0.3)} />
    </g>
  );
}

/** Crosshair marker. */
function Marker({ at, color, size = 7 }: { at: Point; color: string; size?: number }) {
  return (
    <g stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round">
      <circle cx={at.x} cy={at.y} r={size} />
      <path d={`M${at.x - size - 4} ${at.y}h${size * 2 + 8}M${at.x} ${at.y - size - 4}v${size * 2 + 8}`} />
    </g>
  );
}

export default function SpatterGame() {
  const t = useTranslations("Games.blood");
  const tGames = useTranslations("Games");
  const { best, submit } = useBestScore("blood");
  const [round, setRound] = useState(0);
  const [pattern, setPattern] = useState(() => makeRound(0));
  const [guess, setGuess] = useState<Point | null>(null);
  const [errors, setErrors] = useState<number[]>([]);
  const [aim, setAim] = useState<Point | null>(null);
  const [done, setDone] = useState(false);
  const error = guess ? distance(guess, pattern.origin) : null;
  const total = errors.reduce((a, e) => a + scoreGuess(e), 0);
  const max = ROUNDS * 100;

  const place = (p: Point) => {
    if (guess || done) return;
    const err = distance(p, pattern.origin);
    setGuess(p);
    setErrors((prev) => [...prev, err]);
  };

  const onPointer = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    place({
      x: ((e.clientX - rect.left) / rect.width) * WALL.width,
      y: ((e.clientY - rect.top) / rect.height) * WALL.height,
    });
  };

  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (guess || done) return;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-8, 0],
      ArrowRight: [8, 0],
      ArrowUp: [0, -8],
      ArrowDown: [0, 8],
    };
    const current = aim ?? { x: WALL.width / 2, y: WALL.height / 2 };
    if (moves[e.key]) {
      e.preventDefault();
      const [dx, dy] = moves[e.key];
      setAim({
        x: Math.min(WALL.width, Math.max(0, current.x + dx)),
        y: Math.min(WALL.height, Math.max(0, current.y + dy)),
      });
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      place(current);
    }
  };

  const next = () => {
    if (round + 1 >= ROUNDS) {
      setDone(true);
      submit(total);
      return;
    }
    setRound(round + 1);
    setPattern(makeRound(round + 1));
    setGuess(null);
    setAim(null);
  };

  const restart = () => {
    setRound(0);
    setPattern(makeRound(0));
    setGuess(null);
    setAim(null);
    setErrors([]);
    setDone(false);
  };

  const stats = meanAndSd(errors);

  return (
    <div>
      <p className="text-sm text-[color:var(--muted-foreground)] text-pretty">{t("intro")}</p>

      <div className="mt-4 flex items-center justify-between text-xs font-medium text-[color:var(--muted-foreground)] tabular">
        <span>{done ? t("done") : t("round", { n: round + 1, total: ROUNDS })}</span>
        <span>
          {t("total", { score: total, max })}
          {best !== null && ` · ${tGames("best", { score: best })}`}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${WALL.width} ${WALL.height}`}
        role="application"
        aria-label={t("wallLabel")}
        tabIndex={0}
        onPointerDown={onPointer}
        onKeyDown={onKey}
        className={`mt-2 w-full rounded-xl border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-ring)] ${
          guess || done ? "" : "cursor-crosshair"
        }`}
      >
        {/* Wall tiles */}
        <g stroke="var(--card-border)" strokeWidth="0.6">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`v${i}`} d={`M${(i + 1) * 40} 0V${WALL.height}`} />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${(i + 1) * 43}H${WALL.width}`} />
          ))}
        </g>

        {pattern.stains.map((s, i) => (
          <StainShape key={i} stain={s} />
        ))}

        {guess && (
          <>
            {/* Stringing: each stain's axis traced back toward the origin. */}
            <g stroke="var(--muted-foreground)" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.8">
              {pattern.stains.map((s, i) => {
                const back = distance(s, pattern.origin) + 30;
                return (
                  <path
                    key={i}
                    d={`M${s.x} ${s.y}L${s.x - Math.cos(s.direction) * back} ${s.y - Math.sin(s.direction) * back}`}
                  />
                );
              })}
            </g>
            <path
              d={`M${guess.x} ${guess.y}L${pattern.origin.x} ${pattern.origin.y}`}
              stroke="var(--accent)"
              strokeWidth="1.2"
            />
            <Marker at={pattern.origin} color="var(--foreground)" />
            <Marker at={guess} color="var(--accent)" size={5} />
          </>
        )}

        {!guess && aim && <Marker at={aim} color="var(--accent)" size={5} />}
      </svg>

      <div className="mt-4 min-h-10 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
        {done ? (
          <>
            <p className="text-sm">
              <span className="font-semibold">{t("total", { score: total, max })}</span>
              <span className="block text-[color:var(--muted-foreground)] tabular">
                {t("stats", { mean: stats.mean.toFixed(1), sd: stats.sd.toFixed(1) })}
              </span>
            </p>
            <button type="button" onClick={restart} className="btn btn-primary">
              {tGames("playAgain")}
            </button>
          </>
        ) : guess && error !== null ? (
          <>
            <p className="text-sm tabular">
              {t("error", { cm: Math.round(error) })}{" "}
              <span className="font-semibold text-[color:var(--accent)]">
                {t("points", { points: scoreGuess(error) })}
              </span>
            </p>
            <button type="button" onClick={next} className="btn btn-primary">
              {round + 1 >= ROUNDS ? t("finish") : t("next")}
            </button>
          </>
        ) : (
          <p className="text-xs text-[color:var(--muted-foreground)]">{t("keyboard")}</p>
        )}
      </div>
    </div>
  );
}
