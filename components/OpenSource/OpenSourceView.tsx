"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import useSWR from "swr";
import { Code2, FolderGit2, Github, History, Star } from "lucide-react";

import { openSource } from "@/data/openSource";
import {
  reposApiUrl,
  sortRepos,
  splitFeatured,
  summarize,
  toRepos,
  type Repo,
  type RepoSort,
} from "@/lib/github";
import SectionUnderline from "@/components/Theme/SectionUnderline";
import FeaturedRepoCard from "./FeaturedRepoCard";
import LanguageBars from "./LanguageBars";
import RepoCard from "./RepoCard";

const SORTS: RepoSort[] = ["recent", "stars", "name"];

const fetchRepos = async (url: string) => {
  const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  return toRepos(await res.json(), openSource);
};

type Props = {
  /** Repositories fetched on the server; null when GitHub couldn't be reached there. */
  initialRepos: Repo[] | null;
};

export default function OpenSourceView({ initialRepos }: Props) {
  const t = useTranslations("OpenSource");
  const profileUrl = `https://github.com/${openSource.username}`;

  // The server normally hands us the data. If it couldn't (rate limit at
  // build time), fetch from the visitor's browser instead.
  const { data, error } = useSWR(initialRepos ? null : reposApiUrl(openSource.username), fetchRepos, {
    revalidateOnFocus: false,
  });
  const repos = initialRepos ?? data ?? null;

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <h1 className="display text-4xl md:text-5xl text-balance">{t("title")}</h1>
        <SectionUnderline seed={81} className="mt-2" />
        <p className="mt-3 text-base md:text-lg leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
          {t("subtitle")}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            {t("githubProfile")}
          </a>
        </div>
      </motion.header>

      {repos ? (
        <RepoSections repos={repos} />
      ) : error ? (
        <div className="card mt-12 flex flex-col items-center gap-4 py-16 px-6 text-center">
          <p className="text-[color:var(--muted-foreground)]">{t("error")}</p>
          <a href={`${profileUrl}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn">
            <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            {t("errorAction")}
          </a>
        </div>
      ) : (
        <LoadingState label={t("loading")} />
      )}
    </section>
  );
}

function RepoSections({ repos }: { repos: Repo[] }) {
  const t = useTranslations("OpenSource");
  const locale = useLocale();
  const [language, setLanguage] = useState<string | null>(null);
  const [sort, setSort] = useState<RepoSort>("recent");

  const stats = useMemo(() => summarize(repos), [repos]);
  const { featured } = useMemo(() => splitFeatured(repos, openSource.featured), [repos]);
  const listed = useMemo(
    () => sortRepos(language ? repos.filter((r) => r.language === language) : repos, sort),
    [repos, language, sort]
  );

  const nf = new Intl.NumberFormat(locale);
  const tiles = [
    { icon: FolderGit2, label: t("stats.repos"), value: nf.format(stats.repoCount) },
    { icon: Star, label: t("stats.stars"), value: nf.format(stats.stars) },
    { icon: Code2, label: t("stats.languages"), value: nf.format(stats.languages.length) },
    { icon: History, label: t("stats.since"), value: stats.firstYear ? String(stats.firstYear) : "—" },
  ];

  return (
    <>
      <dl className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {tiles.map(({ icon: Icon, label, value }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
            className="card p-5"
          >
            <dt className="flex items-center gap-2 text-xs font-medium text-[color:var(--muted-foreground)]">
              <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              {label}
            </dt>
            <dd className="display mt-2 text-3xl md:text-4xl tabular">{value}</dd>
          </motion.div>
        ))}
      </dl>

      {featured.length > 0 && (
        <section className="mt-16" aria-labelledby="featured-repos">
          <h2 id="featured-repos" className="display text-2xl md:text-3xl">
            {t("featuredTitle")}
          </h2>
          <SectionUnderline seed={83} className="mt-1" />
          <p className="mt-2 text-sm md:text-base text-[color:var(--muted-foreground)] text-pretty">
            {t("featuredDescription")}
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((repo, i) => (
              <FeaturedRepoCard key={repo.name} repo={repo} index={i} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-16 grid grid-cols-1 lg:grid-cols-[17rem_minmax(0,1fr)] gap-6 items-start" aria-labelledby="all-repos">
        <aside className="lg:sticky lg:top-28">
          <LanguageBars
            languages={stats.languages}
            total={stats.repoCount}
            selected={language}
            onSelect={setLanguage}
          />
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="all-repos" className="display text-2xl md:text-3xl">
                {t("allTitle")}
              </h2>
              <p className="mt-1 text-sm text-[color:var(--muted-foreground)] tabular" aria-live="polite">
                {language
                  ? t("countWithLanguage", { count: listed.length, language })
                  : t("count", { count: listed.length })}
              </p>
            </div>
            <div
              role="radiogroup"
              aria-label={t("sort.label")}
              className="inline-flex rounded-lg border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-0.5"
            >
              {SORTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={sort === s}
                  onClick={() => setSort(s)}
                  className={`h-8 rounded-md px-3 text-xs font-medium transition-colors ${
                    sort === s
                      ? "bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                      : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
                  }`}
                >
                  {t(`sort.${s}`)}
                </button>
              ))}
            </div>
          </div>

          <ul aria-label={t("allTitle")} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {listed.map((repo) => (
              <li key={repo.name}>
                <RepoCard repo={repo} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function LoadingState({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="mt-10 flex flex-col gap-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="card h-[104px] animate-pulse" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 2 }, (_, i) => (
          <div key={i} className="card h-60 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
