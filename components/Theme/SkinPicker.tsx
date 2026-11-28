"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, FlaskConical, Palette, Sparkles } from "lucide-react";

import { SKINS, useSkin, type Skin } from "./SkinProvider";
import BloodDrop from "./BloodDrop";
import SmileyMark from "./SmileyMark";
import PortalMark from "./PortalMark";
import SaberMark from "./SaberMark";
import SpiderMark from "./SpiderMark";

/** Little preview tile in each skin's own colours. */
function SkinSwatch({ skin, size = "w-9 h-9" }: { skin: Skin; size?: string }) {
  const styles: Record<Skin, string> = {
    default: "bg-[linear-gradient(135deg,#212a3e_0%,#394867_45%,#7ec2e6_100%)]",
    blood: "bg-[linear-gradient(135deg,#0c0909_0%,#2a0a0e_55%,#b3121f_100%)]",
    mentalist: "bg-[linear-gradient(135deg,#f4ede1_0%,#e7c98f_60%,#c8913a_100%)]",
    chem: "bg-[linear-gradient(135deg,#0a120c_0%,#2f7d32_60%,#e9c43b_100%)]",
    portal: "bg-[linear-gradient(135deg,#080b18_0%,#1d4f6b_55%,#97ce4c_100%)]",
    sith: "bg-[linear-gradient(135deg,#050506_0%,#2a0609_55%,#d8202a_100%)]",
    spider: "bg-[linear-gradient(135deg,#0e1a3a_0%,#1f4aa8_50%,#d7232f_100%)]",
  };
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg ring-1 ring-black/10 ${styles[skin]} ${size}`}
    >
      {skin === "default" && <Sparkles className="w-4 h-4 text-white/90" strokeWidth={1.75} />}
      {skin === "blood" && <BloodDrop className="w-3.5 h-[18px]" />}
      {skin === "chem" && <FlaskConical className="w-4 h-4 text-[#d9ffd2]" strokeWidth={2} />}
      {skin === "portal" && <PortalMark color="#d4f77c" className="w-5 h-5" />}
      {skin === "sith" && (
        <span style={{ ["--saber" as string]: "#ff2a2a", ["--saber-core" as string]: "#fff4f4" }}>
          <SaberMark className="w-5 h-5" />
        </span>
      )}
      {skin === "spider" && (
        <span
          className="text-white"
          style={{ ["--spider-red" as string]: "#fff", ["--spider-blue" as string]: "#fff" }}
        >
          <SpiderMark className="w-5 h-5" />
        </span>
      )}
      {skin === "mentalist" && (
        <span style={{ ["--smiley" as string]: "#b3362b" }}>
          <SmileyMark className="w-5 h-5" />
        </span>
      )}
    </span>
  );
}

export default function SkinPicker({ mobile = false }: { mobile?: boolean }) {
  const t = useTranslations("Skins");
  const { skin, setSkin } = useSkin();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const choose = (next: Skin) => {
    setSkin(next);
    setOpen(false);
  };

  if (mobile) {
    return (
      <div role="radiogroup" aria-label={t("picker")} className="grid grid-cols-2 gap-2 [&>*:last-child:nth-child(odd)]:col-span-2">
        {SKINS.map((s) => {
          const active = skin === s;
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => choose(s)}
              className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors ${
                active
                  ? "border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                  : "border-[color:var(--card-border)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
              }`}
            >
              <SkinSwatch skin={s} size="w-8 h-8" />
              <span className="truncate max-w-full">{t(`${s}.name`)}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("picker")}
        title={t("picker")}
        className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
      >
        <Palette className="w-[18px] h-[18px]" strokeWidth={1.75} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t("picker")}
          className="absolute right-0 mt-2 w-80 rounded-xl overflow-hidden z-50 border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-xl shadow-[var(--shadow-lg)] p-1.5"
        >
          <p className="px-2.5 pt-1.5 pb-2 text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
            {t("picker")}
          </p>
          {SKINS.map((s) => {
            const active = skin === s;
            return (
              <button
                key={s}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => choose(s)}
                className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors ${
                  active
                    ? "bg-[color:var(--accent-soft)]"
                    : "hover:bg-[color:var(--accent-soft)]"
                }`}
              >
                <SkinSwatch skin={s} />
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-medium text-[color:var(--foreground)]">
                    {t(`${s}.name`)}
                  </span>
                  <span className="block text-xs text-[color:var(--muted-foreground)] truncate">
                    {t(`${s}.description`)}
                  </span>
                </span>
                {active && (
                  <Check className="w-4 h-4 shrink-0 text-[color:var(--accent)]" strokeWidth={2.25} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
