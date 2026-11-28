"use client";

import { useEffect, useRef, type ComponentType } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { X } from "lucide-react";

import { SKINS, useSkin, type Skin } from "@/components/Theme/SkinProvider";

const Loading = () => <div className="h-72" aria-hidden="true" />;

// One chunk per game: only the active skin's game is downloaded.
const GAMES: Partial<Record<Skin, ComponentType>> = {
  blood: dynamic(() => import("./SpatterGame"), { ssr: false, loading: Loading }),
  mentalist: dynamic(() => import("./CardTrick"), { ssr: false, loading: Loading }),
  chem: dynamic(() => import("./SynthesisGame"), { ssr: false, loading: Loading }),
  portal: dynamic(() => import("./PortalShot"), { ssr: false, loading: Loading }),
  sith: dynamic(() => import("./DeflectGame"), { ssr: false, loading: Loading }),
  spider: dynamic(() => import("./SwingGame"), { ssr: false, loading: Loading }),
};

/** On the Classic skin there's no game: hint at the others instead. */
function ClassicHint() {
  const t = useTranslations("Games");
  const skinT = useTranslations("Skins");
  const { setSkin } = useSkin();

  return (
    <div>
      <p className="text-[color:var(--muted-foreground)] text-pretty">{t("default.text")}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {SKINS.filter((s) => s !== "default").map((s) => (
          <button key={s} type="button" onClick={() => setSkin(s)} className="btn justify-center">
            {skinT(`${s}.name`)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function GameDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations("Games");
  const { skin } = useSkin();
  const panelRef = useRef<HTMLDivElement>(null);
  const Game = GAMES[skin];

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-[120] grid place-items-center p-3 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="card w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto p-5 sm:p-7 outline-none"
        // Opaque, unlike the glass cards: page text behind a game is noise.
        style={{ background: "var(--background-elevated)" }}
      >
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--accent)]">{t("found")}</p>
            <h2 id="game-title" className="display mt-1 text-2xl sm:text-3xl">
              {t(`${skin}.title`)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="shrink-0 grid place-items-center w-9 h-9 rounded-lg border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>
        <div className="mt-5">{Game ? <Game key={skin} /> : <ClassicHint />}</div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
