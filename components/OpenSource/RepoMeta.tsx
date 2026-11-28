"use client";

import { useLocale, useTranslations } from "next-intl";
import { GitFork, History, Scale, Star } from "lucide-react";

import type { Repo } from "@/lib/github";
import { languageColor } from "@/lib/language_colors";
import { formatMonth } from "@/lib/format_month";

type Props = {
  repo: Repo;
  /** Also show the license (used on the larger featured cards). */
  showLicense?: boolean;
  className?: string;
};

/** Language, stars, forks, license and last update of a repository, in one row. */
export default function RepoMeta({ repo, showLicense = false, className = "" }: Props) {
  const t = useTranslations("OpenSource");
  const locale = useLocale();
  const nf = new Intl.NumberFormat(locale);

  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[color:var(--muted-foreground)] ${className}`}>
      {repo.language && (
        <li className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full ring-1 ring-[color:var(--card-border)]"
            style={{ backgroundColor: languageColor(repo.language) }}
          />
          {repo.language}
        </li>
      )}
      <li className="inline-flex items-center gap-1 tabular" aria-label={t("starsLabel", { count: repo.stars })}>
        <Star className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        {nf.format(repo.stars)}
      </li>
      {repo.forks > 0 && (
        <li className="inline-flex items-center gap-1 tabular" aria-label={t("forksLabel", { count: repo.forks })}>
          <GitFork className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          {nf.format(repo.forks)}
        </li>
      )}
      {showLicense && repo.license && (
        <li className="inline-flex items-center gap-1">
          <Scale className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          {repo.license}
        </li>
      )}
      <li className="inline-flex items-center gap-1">
        <History className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        {t("updated", { date: formatMonth(repo.pushedAt.slice(0, 7), locale) })}
      </li>
    </ul>
  );
}
