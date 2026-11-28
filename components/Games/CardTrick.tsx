"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, MotionConfig } from "framer-motion";

import { REVEAL_INDEX, ROUNDS, columns, drawCards, gather, isRed, type Card } from "@/lib/games/cardTrick";
import SmileyMark from "@/components/Theme/SmileyMark";

const THINK_MS = 1100;
const PROMPTS = ["pick", "again", "last"] as const;

function CardFace({ card, big = false }: { card: Card; big?: boolean }) {
  return (
    <span
      className={`flex items-center justify-center gap-0.5 rounded-md border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] font-semibold tabular shadow-[var(--shadow-sm)] ${
        big ? "w-28 h-40 text-4xl rounded-xl" : "w-full h-8 sm:h-9 text-sm"
      }`}
      style={{ color: isRed(card) ? "var(--smiley, #c0392b)" : "var(--foreground)" }}
    >
      {card.rank}
      <span aria-hidden="true">{card.suit}</span>
    </span>
  );
}

export default function CardTrick() {
  const t = useTranslations("Games.mentalist");
  const tGames = useTranslations("Games");
  const [cards, setCards] = useState<Card[]>(() => drawCards());
  const [answers, setAnswers] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [explain, setExplain] = useState(false);

  const thinking = answers === ROUNDS && !revealed;
  useEffect(() => {
    if (!thinking) return;
    const id = window.setTimeout(() => setRevealed(true), THINK_MS);
    return () => window.clearTimeout(id);
  }, [thinking]);

  const choose = (column: number) => {
    if (answers >= ROUNDS) return;
    setCards((current) => gather(current, column));
    setAnswers((n) => n + 1);
  };

  const restart = () => {
    setCards(drawCards());
    setAnswers(0);
    setRevealed(false);
    setExplain(false);
  };

  if (revealed) {
    const card = cards[REVEAL_INDEX];
    return (
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <CardFace card={card} big />
          <SmileyMark className="absolute -right-5 -top-5 w-11 h-11 rotate-12" />
        </motion.div>
        <p className="display mt-6 text-2xl" aria-live="polite">
          {t("reveal", { card: `${card.rank}${card.suit}` })}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={restart} className="btn btn-primary">
            {tGames("playAgain")}
          </button>
          <button type="button" onClick={() => setExplain((v) => !v)} className="btn" aria-expanded={explain}>
            {t("how")}
          </button>
        </div>
        {explain && (
          <p className="mt-4 max-w-md text-sm text-[color:var(--muted-foreground)] text-pretty">{t("explain")}</p>
        )}
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <p className="text-sm text-[color:var(--muted-foreground)] text-pretty" aria-live="polite">
        {thinking ? t("thinking") : t(PROMPTS[answers])}
      </p>

      <div className={`mt-4 grid grid-cols-3 gap-2 sm:gap-4 ${thinking ? "opacity-60" : ""}`}>
        {columns(cards).map((column, c) => (
          <button
            key={c}
            type="button"
            onClick={() => choose(c)}
            disabled={thinking}
            aria-label={t("columnLabel", { n: c + 1 })}
            className="group flex flex-col gap-1.5 rounded-xl p-2 sm:p-3 border border-[color:var(--card-border)] bg-[color:var(--card-bg)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors disabled:pointer-events-none"
          >
            {column.map((card) => (
              <motion.span key={card.id} layout layoutId={card.id} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <CardFace card={card} />
              </motion.span>
            ))}
            <span className="mt-1 text-xs font-medium text-[color:var(--muted-foreground)] group-hover:text-[color:var(--foreground)]">
              {t("column", { n: c + 1 })}
            </span>
          </button>
        ))}
      </div>
    </MotionConfig>
  );
}
