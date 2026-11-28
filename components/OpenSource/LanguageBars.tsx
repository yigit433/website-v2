"use client";

import { useTranslations } from "next-intl";
import { X } from "lucide-react";

import type { LanguageShare } from "@/lib/github";
import { languageColor } from "@/lib/language_colors";

type Props = {
  languages: LanguageShare[];
  total: number;
  selected: string | null;
  onSelect: (language: string | null) => void;
};

/**
 * Ranked bars: how many repositories use each primary language, largest
 * first, in one hue. Each row doubles as a filter for the repository list;
 * the chosen language keeps the accent while the others go grey.
 */
export default function LanguageBars({ languages, total, selected, onSelect }: Props) {
  const t = useTranslations("OpenSource");
  const max = Math.max(1, ...languages.map((l) => l.count));

  return (
    <div className="card p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="display text-xl">{t("languagesTitle")}</h2>
          <p className="mt-1 text-xs text-[color:var(--muted-foreground)]">{t("languagesDescription")}</p>
        </div>
        {selected && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
          >
            <X className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
            {t("allLanguages")}
          </button>
        )}
      </div>

      <ul className="mt-4 -mx-2 flex flex-col gap-0.5">
        {languages.map((lang) => {
          const active = selected === lang.name;
          const dimmed = selected !== null && !active;
          const share = Math.round((lang.count / Math.max(1, total)) * 100);
          return (
            <li key={lang.name}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(active ? null : lang.name)}
                title={t("languageShare", { count: lang.count, share })}
                className={`flex w-full flex-col gap-1.5 rounded-lg px-2 py-2 text-left transition-colors ${
                  active ? "bg-[color:var(--accent-soft)]" : "hover:bg-[color:var(--accent-soft)]"
                }`}
              >
                {/* Name and figure on one line, the bar full-width beneath so
                    lengths stay comparable in a narrow sidebar. */}
                <span className="flex items-center justify-between gap-3">
                  <span
                    className={`flex min-w-0 items-center gap-2 text-sm transition-colors ${
                      dimmed ? "text-[color:var(--muted-foreground)]" : "text-[color:var(--foreground)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-[color:var(--card-border)]"
                      style={{ backgroundColor: languageColor(lang.name) }}
                    />
                    <span className="truncate">{lang.name}</span>
                  </span>
                  <span className="text-sm font-medium tabular text-[color:var(--foreground)]">{lang.count}</span>
                </span>
                <span aria-hidden="true" className="block h-1.5 rounded-r-[4px] bg-[color:var(--card-border)]">
                  <span
                    className="block h-full rounded-r-[4px] transition-[width,background-color] duration-500"
                    style={{
                      width: `${(lang.count / max) * 100}%`,
                      backgroundColor: dimmed ? "var(--color-grey)" : "var(--accent)",
                    }}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
