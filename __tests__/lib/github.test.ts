import { describe, it, expect } from "vitest";
import { sortRepos, splitFeatured, summarize, toRepos, type GitHubRepo, type Repo } from "@/lib/github";

const raw = (overrides: Partial<GitHubRepo>): GitHubRepo => ({
  name: "repo",
  description: "A repo",
  html_url: "https://github.com/u/repo",
  homepage: null,
  language: "Go",
  stargazers_count: 0,
  forks_count: 0,
  topics: [],
  license: null,
  archived: false,
  fork: false,
  pushed_at: "2025-01-01T00:00:00Z",
  created_at: "2022-01-01T00:00:00Z",
  ...overrides,
});

const repo = (overrides: Partial<Repo>): Repo => ({
  name: "repo",
  description: null,
  url: "https://github.com/u/repo",
  homepage: null,
  language: "Go",
  stars: 0,
  forks: 0,
  topics: [],
  license: null,
  archived: false,
  pushedAt: "2025-01-01T00:00:00Z",
  createdAt: "2022-01-01T00:00:00Z",
  ...overrides,
});

describe("toRepos", () => {
  it("drops forks and hidden repositories (case-insensitive)", () => {
    const result = toRepos(
      [raw({ name: "keep" }), raw({ name: "a-fork", fork: true }), raw({ name: "Profile" })],
      { hidden: ["profile"] }
    );
    expect(result.map((r) => r.name)).toEqual(["keep"]);
  });

  it("normalises empty text and unknown licenses to null", () => {
    const [r] = toRepos(
      [raw({ description: "  ", homepage: "", license: { spdx_id: "NOASSERTION" } })],
      { hidden: [] }
    );
    expect(r.description).toBeNull();
    expect(r.homepage).toBeNull();
    expect(r.license).toBeNull();
  });

  it("keeps a real license id", () => {
    const [r] = toRepos([raw({ license: { spdx_id: "MIT" } })], { hidden: [] });
    expect(r.license).toBe("MIT");
  });

  it("returns an empty list for a non-array response (e.g. a rate-limit error)", () => {
    expect(toRepos({ message: "API rate limit exceeded" }, { hidden: [] })).toEqual([]);
  });
});

describe("summarize", () => {
  it("totals stars and ranks languages by repository count", () => {
    const stats = summarize([
      repo({ name: "a", language: "Go", stars: 5, createdAt: "2023-02-01T00:00:00Z" }),
      repo({ name: "b", language: "Go", stars: 1, createdAt: "2021-06-01T00:00:00Z" }),
      repo({ name: "c", language: "Rust", stars: 2 }),
      repo({ name: "d", language: null }),
    ]);
    expect(stats.repoCount).toBe(4);
    expect(stats.stars).toBe(8);
    expect(stats.languages).toEqual([
      { name: "Go", count: 2 },
      { name: "Rust", count: 1 },
    ]);
    expect(stats.firstYear).toBe(2021);
  });

  it("handles an empty list", () => {
    expect(summarize([])).toMatchObject({ repoCount: 0, stars: 0, languages: [], firstYear: null });
  });
});

describe("splitFeatured", () => {
  it("returns featured repositories in config order and skips unknown names", () => {
    const repos = [repo({ name: "a" }), repo({ name: "b" }), repo({ name: "c" })];
    const { featured, rest } = splitFeatured(repos, ["c", "missing", "A"]);
    expect(featured.map((r) => r.name)).toEqual(["c", "a"]);
    expect(rest.map((r) => r.name)).toEqual(["b"]);
  });
});

describe("sortRepos", () => {
  const repos = [
    repo({ name: "old-archived", archived: true, stars: 9, pushedAt: "2026-01-01T00:00:00Z" }),
    repo({ name: "beta", stars: 1, pushedAt: "2025-06-01T00:00:00Z" }),
    repo({ name: "alpha", stars: 3, pushedAt: "2024-01-01T00:00:00Z" }),
  ];

  it("puts archived repositories last whatever the order", () => {
    expect(sortRepos(repos, "stars").map((r) => r.name)).toEqual(["alpha", "beta", "old-archived"]);
    expect(sortRepos(repos, "recent").map((r) => r.name)).toEqual(["beta", "alpha", "old-archived"]);
    expect(sortRepos(repos, "name").map((r) => r.name)).toEqual(["alpha", "beta", "old-archived"]);
  });

  it("does not mutate its input", () => {
    const before = repos.map((r) => r.name);
    sortRepos(repos, "name");
    expect(repos.map((r) => r.name)).toEqual(before);
  });
});
