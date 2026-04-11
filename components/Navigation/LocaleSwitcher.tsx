"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const localeData: Record<string, { label: string; flag: string }> = {
  tr: { label: "TR", flag: "\u{1F1F9}\u{1F1F7}" },
  en: { label: "EN", flag: "\u{1F1EC}\u{1F1E7}" },
  de: { label: "DE", flag: "\u{1F1E9}\u{1F1EA}" },
  sq: { label: "SQ", flag: "\u{1F1E6}\u{1F1F1}" },
};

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
        {routing.locales.map((loc) => (
          <button
            key={loc}
            onClick={() => handleChange(loc)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors ${
              locale === loc
                ? "border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                : "border-[color:var(--card-border)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
            }`}
          >
            <span className="mr-1">{localeData[loc].flag}</span>
            {localeData[loc].label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 h-9 px-2.5 rounded-lg text-xs font-medium border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
      >
        <span className="text-sm leading-none">{localeData[locale].flag}</span>
        <span>{localeData[locale].label}</span>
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
        <div className="absolute right-0 mt-2 w-36 rounded-xl overflow-hidden z-50 border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-xl shadow-[var(--shadow-lg)]">
          {routing.locales.map((loc) => (
            <button
              key={loc}
              onClick={() => handleChange(loc)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors ${
                locale === loc
                  ? "font-medium text-[color:var(--foreground)] bg-[color:var(--accent-soft)]"
                  : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:bg-[color:var(--accent-soft)]"
              }`}
            >
              <span className="text-base leading-none">{localeData[loc].flag}</span>
              <span>{localeData[loc].label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
