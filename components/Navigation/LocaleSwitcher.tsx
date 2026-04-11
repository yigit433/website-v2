"use client";

import { useState, useRef, useEffect, type ComponentType } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import TR from "country-flag-icons/react/3x2/TR";
import GB from "country-flag-icons/react/3x2/GB";
import DE from "country-flag-icons/react/3x2/DE";
import AL from "country-flag-icons/react/3x2/AL";

type FlagComponent = ComponentType<{ className?: string; title?: string }>;

const localeData: Record<string, { label: string; Flag: FlagComponent }> = {
  tr: { label: "TR", Flag: TR as FlagComponent },
  en: { label: "EN", Flag: GB as FlagComponent },
  de: { label: "DE", Flag: DE as FlagComponent },
  sq: { label: "SQ", Flag: AL as FlagComponent },
};

function FlagBadge({ Flag, title }: { Flag: FlagComponent; title: string }) {
  return (
    <span className="inline-block w-5 h-[14px] overflow-hidden rounded-[2px] ring-1 ring-[color:var(--card-border)]">
      <Flag
        title={title}
        className="block w-full h-full object-cover"
      />
    </span>
  );
}

export default function LocaleSwitcher({ mobile = false }: { mobile?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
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
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  if (mobile) {
    return (
      <div className="flex items-center gap-1.5">
        {routing.locales.map((loc) => {
          const { label, Flag } = localeData[loc];
          const isActive = locale === loc;
          return (
            <button
              key={loc}
              onClick={() => handleChange(loc)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                isActive
                  ? "border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                  : "border-[color:var(--card-border)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
              }`}
              aria-pressed={isActive}
            >
              <FlagBadge Flag={Flag} title={label} />
              <span>{label}</span>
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
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 h-9 px-2.5 rounded-lg text-xs font-medium border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <FlagBadge Flag={current.Flag} title={current.label} />
        <span>{current.label}</span>
        <svg
          className={`w-3 h-3 opacity-60 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-2 w-40 rounded-xl overflow-hidden z-50 border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-xl shadow-[var(--shadow-lg)]"
        >
          {routing.locales.map((loc) => {
            const { label, Flag } = localeData[loc];
            const isActive = locale === loc;
            return (
              <button
                key={loc}
                role="option"
                aria-selected={isActive}
                onClick={() => handleChange(loc)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-[color:var(--foreground)] bg-[color:var(--accent-soft)]"
                    : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:bg-[color:var(--accent-soft)]"
                }`}
              >
                <FlagBadge Flag={Flag} title={label} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
