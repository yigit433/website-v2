"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";

import type { Repo } from "@/lib/github";
import RepoMeta from "./RepoMeta";

export function ArchivedBadge() {
  const t = useTranslations("OpenSource");
  return (
    <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium text-[color:var(--muted-foreground)] border border-[color:var(--card-border)]">
      {t("archived")}
    </span>
  );
}

/** Compact repository card; the whole card links to the repository on GitHub. */
export default function RepoCard({ repo }: { repo: Repo }) {
  const t = useTranslations("OpenSource");

  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex h-full flex-col p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 truncate text-[15px] font-semibold text-[color:var(--foreground)] transition-colors group-hover:text-[color:var(--accent)]">
          {repo.name}
        </h3>
        <div className="flex items-center gap-2">
          {repo.archived && <ArchivedBadge />}
          <ArrowUpRight
            aria-hidden="true"
            className="w-4 h-4 shrink-0 text-[color:var(--muted-foreground)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--accent)]"
            strokeWidth={1.75}
          />
        </div>
      </div>
      <p
        className={`mt-2 text-sm leading-relaxed line-clamp-2 text-pretty ${
          repo.description ? "text-[color:var(--muted-foreground)]" : "italic text-[color:var(--color-grey)]"
        }`}
      >
        {repo.description ?? t("noDescription")}
      </p>
      <RepoMeta repo={repo} className="mt-auto pt-4" />
    </a>
  );
}
