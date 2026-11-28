"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { elementWords } from "@/data/elementWords";
import { element, groups, isSolved, singleLetters, spell, toggleGroup, type Grouping } from "@/lib/games/elements";
import { useBestScore } from "./useBestScore";

const GAME_SECONDS = 60;
const SOLVED_PAUSE_MS = 650;

const shuffle = <T,>(items: T[]) => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/** A periodic-table tile: atomic number in the corner, symbol in the middle. */
function ElementTile({ symbol, number, small = false }: { symbol: string; number: number; small?: boolean }) {
  return (
    <span
      className={`relative grid place-items-center rounded-md border border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] font-bold tracking-tight ${
        small ? "w-10 h-11 text-base" : "w-12 h-14 sm:w-14 sm:h-16 text-xl sm:text-2xl"
      }`}
    >
      <span className="absolute left-1 top-0.5 text-[9px] font-medium tabular text-[color:var(--muted-foreground)]">
        {number}
      </span>
      {symbol}
    </span>
  );
}

export default function ElementWords() {
  const t = useTranslations("Games.chem");
  const tGames = useTranslations("Games");
  const locale = useLocale();
  const { best, submit } = useBestScore("chem");

  const [phase, setPhase] = useState<"ready" | "playing" | "over">("ready");
  const [words, setWords] = useState<string[]>([]);
  const [{ index, grouping }, setCurrent] = useState<{ index: number; grouping: Grouping }>({
    index: 0,
    grouping: [],
  });
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [solved, setSolved] = useState(false);
  const [free, setFree] = useState("");

  const word = words[index % Math.max(1, words.length)] ?? "";

  const start = () => {
    const list = shuffle(elementWords[locale] ?? elementWords.en);
    setWords(list);
    setCurrent({ index: 0, grouping: singleLetters(list[0]) });
    setScore(0);
    setTimeLeft(GAME_SECONDS);
    setSolved(false);
    setPhase("playing");
  };

  const nextWord = useCallback(() => {
    setCurrent((c) => ({ index: c.index + 1, grouping: singleLetters(words[(c.index + 1) % words.length]) }));
    setSolved(false);
  }, [words]);

  // Countdown.
  useEffect(() => {
    if (phase !== "playing") return;
    const id = window.setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "playing" && timeLeft <= 0) {
      setPhase("over");
      submit(score);
    }
  }, [phase, timeLeft, score, submit]);

  // A solved word scores its length, then the next one comes up.
  useEffect(() => {
    if (!solved) return;
    const id = window.setTimeout(nextWord, SOLVED_PAUSE_MS);
    return () => window.clearTimeout(id);
  }, [solved, nextWord]);

  const tap = (i: number) => {
    if (solved || phase !== "playing") return;
    const next = toggleGroup(grouping, i);
    setCurrent({ index, grouping: next });
    if (isSolved(word, next)) {
      setSolved(true);
      setScore((s) => s + word.length);
    }
  };

  const freeTiles = free.trim() ? spell(free) : null;

  return (
    <div>
      <p className="text-sm text-[color:var(--muted-foreground)] text-pretty">{t("intro")}</p>

      <div className="mt-4 flex items-center justify-between text-xs font-medium text-[color:var(--muted-foreground)] tabular">
        <span>{t("time", { s: Math.max(0, timeLeft) })}</span>
        <span>
          {t("score", { score })}
          {best !== null && ` · ${tGames("best", { score: best })}`}
        </span>
      </div>

      <div className="mt-2 min-h-36 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] p-4 grid place-items-center">
        {phase === "playing" ? (
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center gap-1.5">
              {groups(word, grouping).map((letters, i) => {
                const tile = element(letters);
                return (
                  <button
                    key={`${index}-${i}-${letters}`}
                    type="button"
                    onClick={() => tap(i)}
                    aria-label={tile ? t("tileLabel", { symbol: tile.symbol, n: tile.number }) : letters}
                    className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]"
                  >
                    {tile ? (
                      <ElementTile symbol={tile.symbol} number={tile.number} />
                    ) : (
                      <span
                        className={`grid place-items-center h-14 sm:h-16 rounded-md border border-dashed text-xl sm:text-2xl font-bold ${
                          letters.length === 2
                            ? "w-14 sm:w-16 border-[color:var(--smiley,#c0392b)] text-[color:var(--smiley,#c0392b)]"
                            : "w-12 sm:w-14 border-[color:var(--muted-foreground)] text-[color:var(--muted-foreground)]"
                        }`}
                      >
                        {letters}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="h-5 text-sm font-semibold text-[color:var(--accent)]" aria-live="polite">
              {solved ? t("solved") : ""}
            </p>
          </div>
        ) : phase === "over" ? (
          <div className="text-center" aria-live="polite">
            <p className="display text-2xl">{t("over", { score })}</p>
            <button type="button" onClick={start} className="btn btn-primary mt-4">
              {tGames("playAgain")}
            </button>
          </div>
        ) : (
          <button type="button" onClick={start} className="btn btn-primary">
            {t("start")}
          </button>
        )}
      </div>

      {phase === "playing" && (
        <div className="mt-3 flex justify-end">
          <button type="button" onClick={nextWord} disabled={solved} className="btn">
            {t("skip")}
          </button>
        </div>
      )}

      <div className="mt-6 border-t border-[color:var(--card-border)] pt-5">
        <label htmlFor="element-free" className="text-sm font-semibold">
          {t("freeLabel")}
        </label>
        <input
          id="element-free"
          value={free}
          onChange={(e) => setFree(e.target.value)}
          maxLength={16}
          placeholder={t("freePlaceholder")}
          autoComplete="off"
          className="mt-2 w-full rounded-lg border border-[color:var(--card-border)] bg-[color:var(--card-bg)] px-3 py-2 text-sm outline-none focus:border-[color:var(--accent-ring)]"
        />
        <div className="mt-3 min-h-11" aria-live="polite">
          {freeTiles ? (
            <div className="flex flex-wrap gap-1">
              {freeTiles.map((tile, i) => (
                <ElementTile key={i} symbol={tile.symbol} number={tile.number} small />
              ))}
            </div>
          ) : free.trim() ? (
            <p className="text-sm text-[color:var(--muted-foreground)]">{t("cannot")}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
