"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, FileText } from "lucide-react";

import Config from "@/yigit433.config";
import { resumeLinkProps } from "@/components/Contact/ResumeLink";

// Each resume is labelled in its own language so visitors recognise it.
const languageNames: Record<string, string> = {
  tr: "Türkçe",
  en: "English",
  de: "Deutsch",
  sq: "Shqip",
};

/** Lists every configured resume (one row per language). */
export default function ResumeCard() {
  const t = useTranslations("AboutMe");
  const entries = Object.entries(Config.resume ?? {}).filter(
    (entry): entry is [string, string] => Boolean(entry[1])
  );

  if (entries.length === 0) return null;

  return (
    <div className="card p-7 md:p-8">
      <h2 className="display text-xl md:text-2xl">{t("resumeTitle")}</h2>
      <ul className="mt-5 divide-y divide-[color:var(--card-border)]">
        {entries.map(([lang, href]) => (
          <li key={lang} className="py-1 first:pt-0 last:pb-0">
            <a
              {...resumeLinkProps(href)}
              className="group flex items-center gap-3 py-2.5 transition-colors hover:text-[color:var(--accent)]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
                <FileText className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-medium">
                  {languageNames[lang] ?? lang.toUpperCase()}
                </span>
                <span className="block text-xs text-[color:var(--muted-foreground)]">
                  PDF · {lang.toUpperCase()}
                </span>
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-[color:var(--muted-foreground)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
