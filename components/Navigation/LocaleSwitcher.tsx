"use client";

import { useState, useRef, useEffect, type ComponentType } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
// Square (1x1) flags so they fill a circle without letterboxing.
import TR from "country-flag-icons/react/1x1/TR";
import GB from "country-flag-icons/react/1x1/GB";
import DE from "country-flag-icons/react/1x1/DE";
import AL from "country-flag-icons/react/1x1/AL";

type FlagComponent = ComponentType<{ className?: string; title?: string }>;

// Each language is named in itself so visitors recognise their own.
const localeData: Record<string, { label: string; name: string; Flag: FlagComponent }> = {
  tr: { label: "TR", name: "Türkçe", Flag: TR as FlagComponent },
  en: { label: "EN", name: "English", Flag: GB as FlagComponent },
  de: { label: "DE", name: "Deutsch", Flag: DE as FlagComponent },
  sq: { label: "SQ", name: "Shqip", Flag: AL as FlagComponent },
};

/** A flag cropped to a circle; `size` is a Tailwind size class pair. */
function RoundFlag({ Flag, size = "w-5 h-5" }: { Flag: FlagComponent; size?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 ${size}`}
    >
      <Flag className="absolute inset-0 block h-full w-full" />
      {/* soft highlight so the flag reads as a round badge, not a flat crop */}
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.35),transparent_55%)]" />
    </span>
  );
}

export default function LocaleSwitcher({ mobile = false }: { mobile?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("CommandPalette");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
    setOpen(false);
  };

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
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

  if (mobile) {
    return (
      <div className="flex items-center gap-2.5">
        {routing.locales.map((loc) => {
          const { name, Flag } = localeData[loc];
          const isActive = locale === loc;
          return (
            <button
              key={loc}
              type="button"
              onClick={() => handleChange(loc)}
              aria-pressed={isActive}
              aria-label={name}
              title={name}
              className={`flex rounded-full transition-all ${
                isActive
                  ? "ring-2 ring-[color:var(--accent)] ring-offset-2 ring-offset-[color:var(--background)]"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <RoundFlag Flag={Flag} size="w-8 h-8" />
            </button>
          );
        })}
      </div>
    );
  }

  const current = localeData[locale];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("switchLocale")} — ${current.name}`}
        title={current.name}
        className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:scale-105 ${
          open
            ? "ring-2 ring-[color:var(--accent)] ring-offset-2 ring-offset-[color:var(--background)]"
            : "ring-1 ring-[color:var(--card-border)] hover:ring-2 hover:ring-[color:var(--accent-ring)]"
        }`}
      >
        <RoundFlag Flag={current.Flag} size="w-9 h-9" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t("switchLocale")}
          className="absolute right-0 mt-2 w-44 rounded-xl overflow-hidden z-50 border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-xl shadow-[var(--shadow-lg)] p-1"
        >
          {routing.locales.map((loc) => {
            const { label, name, Flag } = localeData[loc];
            const isActive = locale === loc;
            return (
              <button
                key={loc}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => handleChange(loc)}
                className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "font-medium text-[color:var(--foreground)] bg-[color:var(--accent-soft)]"
                    : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:bg-[color:var(--accent-soft)]"
                }`}
              >
                <RoundFlag Flag={Flag} size="w-6 h-6" />
                <span className="flex-1 text-left">{name}</span>
                {isActive ? (
                  <Check className="w-4 h-4 text-[color:var(--accent)]" strokeWidth={2.25} />
                ) : (
                  <span className="text-[11px] tabular text-[color:var(--muted-foreground)]">{label}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
