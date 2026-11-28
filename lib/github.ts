import type { OpenSourceConfig } from "@/data/openSource";

/** A public repository, trimmed to what the open-source page shows. */
export type Repo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  license: string | null;
  archived: boolean;
  /** ISO timestamp of the last push. */
  pushedAt: string;
  /** ISO timestamp of when the repository was created. */
  createdAt: string;
};

/** The fields we read from GitHub's REST "list repositories" response. */
export type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  license: { spdx_id: string | null } | null;
  archived: boolean;
  fork: boolean;
  pushed_at: string;
  created_at: string;
};

/** Seconds between refreshes of the GitHub data. */
export const GITHUB_REVALIDATE_SECONDS = 6 * 60 * 60;

/** One request returns every public repository the user owns (up to 100). */
export const reposApiUrl = (username: string) =>
  `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&per_page=100`;

/** Drops forks and hidden repositories and maps the rest to `Repo`. */
export function toRepos(raw: unknown, config: Pick<OpenSourceConfig, "hidden">): Repo[] {
  if (!Array.isArray(raw)) return [];
  const hidden = new Set(config.hidden.map((n) => n.toLowerCase()));
  return (raw as GitHubRepo[])
    .filter((r) => !r.fork && !hidden.has(r.name.toLowerCase()))
    .map((r) => ({
      name: r.name,
      description: r.description?.trim() || null,
      url: r.html_url,
      homepage: r.homepage?.trim() || null,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      topics: r.topics ?? [],
      license: r.license?.spdx_id && r.license.spdx_id !== "NOASSERTION" ? r.license.spdx_id : null,
      archived: r.archived,
      pushedAt: r.pushed_at,
      createdAt: r.created_at,
    }));
}

export type LanguageShare = { name: string; count: number };

/** Headline numbers plus the repository count per primary language, largest first. */
export function summarize(repos: Repo[]) {
  const counts = new Map<string, number>();
  for (const r of repos) {
    if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  const languages: LanguageShare[] = [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const firstYear = repos.reduce<number | null>((min, r) => {
    const year = Number(r.createdAt.slice(0, 4));
    return min === null || year < min ? year : min;
  }, null);

  return {
    repoCount: repos.length,
    stars: repos.reduce((sum, r) => sum + r.stars, 0),
    forks: repos.reduce((sum, r) => sum + r.forks, 0),
    languages,
    firstYear,
  };
}

/** Splits repositories into the configured featured ones (in config order) and the rest. */
export function splitFeatured(repos: Repo[], featured: string[]) {
  const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
  const picked = featured
    .map((name) => byName.get(name.toLowerCase()))
    .filter((r): r is Repo => Boolean(r));
  const pickedNames = new Set(picked.map((r) => r.name));
  return { featured: picked, rest: repos.filter((r) => !pickedNames.has(r.name)) };
}

export type RepoSort = "recent" | "stars" | "name";

/** Sorts a copy; archived repositories always go last. */
export function sortRepos(repos: Repo[], sort: RepoSort): Repo[] {
  const compare: Record<RepoSort, (a: Repo, b: Repo) => number> = {
    recent: (a, b) => b.pushedAt.localeCompare(a.pushedAt),
    stars: (a, b) => b.stars - a.stars || b.pushedAt.localeCompare(a.pushedAt),
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return [...repos].sort((a, b) => Number(a.archived) - Number(b.archived) || compare[sort](a, b));
}

/**
 * Server-side fetch, cached and refreshed every few hours. Returns null when
 * GitHub can't be reached (e.g. rate limited), so the page can fall back to
 * fetching from the visitor's browser. Set GITHUB_TOKEN to lift the limit.
 */
export async function fetchRepos(config: OpenSourceConfig): Promise<Repo[] | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(reposApiUrl(config.username), {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: { revalidate: GITHUB_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return toRepos(await res.json(), config);
  } catch {
    return null;
  }
}
