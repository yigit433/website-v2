import { afterEach, describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SWRConfig } from "swr";
import OpenSourceView from "@/components/OpenSource/OpenSourceView";
import { openSource } from "@/data/openSource";
import type { GitHubRepo, Repo } from "@/lib/github";

const repo = (name: string, language: string, overrides: Partial<Repo> = {}): Repo => ({
  name,
  description: `${name} description`,
  url: `https://github.com/yigit433/${name}`,
  homepage: null,
  language,
  stars: 1,
  forks: 0,
  topics: [],
  license: null,
  archived: false,
  pushedAt: "2025-01-01T00:00:00Z",
  createdAt: "2022-01-01T00:00:00Z",
  ...overrides,
});

const [firstFeatured] = openSource.featured;
const repos: Repo[] = [
  repo(firstFeatured, "Go", { homepage: "https://pkg.go.dev/github.com/yigit433/x", topics: ["cli"] }),
  repo("rusty", "Rust"),
  repo("typed", "TypeScript"),
  repo("gopher", "Go"),
];

/** A fresh SWR cache per test so fallback fetches don't leak between tests. */
const renderView = (initialRepos: Repo[] | null) =>
  render(
    <SWRConfig value={{ provider: () => new Map(), dedupingInterval: 0 }}>
      <OpenSourceView initialRepos={initialRepos} />
    </SWRConfig>
  );

const listedNames = () =>
  within(screen.getByRole("list", { name: "allTitle" }))
    .getAllByRole("heading", { level: 3 })
    .map((h) => h.textContent);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("OpenSourceView", () => {
  it("renders the heading, a link to the GitHub profile and the stats", () => {
    renderView(repos);
    expect(screen.getByRole("heading", { level: 1, name: "title" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /githubProfile/ })).toHaveAttribute(
      "href",
      `https://github.com/${openSource.username}`
    );
    // 4 repos, 4 stars, 3 languages
    expect(screen.getAllByText("4")).not.toHaveLength(0);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("shows configured featured repositories as large cards with their links", () => {
    renderView(repos);
    const featured = screen.getByRole("region", { name: "featuredTitle" });
    expect(within(featured).getByRole("heading", { level: 3, name: firstFeatured })).toBeInTheDocument();
    expect(within(featured).getByRole("link", { name: /docs/ })).toHaveAttribute(
      "href",
      "https://pkg.go.dev/github.com/yigit433/x"
    );
    expect(within(featured).getByText("cli")).toBeInTheDocument();
  });

  it("lists every repository and filters by language from the bars", async () => {
    const user = userEvent.setup();
    renderView(repos);
    expect(listedNames()).toHaveLength(4);

    const goBar = screen.getByRole("button", { name: /^Go/ });
    await user.click(goBar);
    expect(goBar).toHaveAttribute("aria-pressed", "true");
    expect(listedNames().sort()).toEqual([firstFeatured, "gopher"].sort());

    await user.click(screen.getByRole("button", { name: /allLanguages/ }));
    expect(listedNames()).toHaveLength(4);
  });

  it("sorts by name", async () => {
    const user = userEvent.setup();
    renderView(repos);
    await user.click(screen.getByRole("radio", { name: "sort.name" }));
    const names = listedNames();
    expect(names).toEqual([...names].sort((a, b) => a!.localeCompare(b!)));
  });

  it("fetches from the browser when the server had no data", async () => {
    const payload: Partial<GitHubRepo>[] = [
      {
        name: "from-browser",
        description: null,
        html_url: "https://github.com/yigit433/from-browser",
        homepage: null,
        language: "C",
        stargazers_count: 2,
        forks_count: 0,
        license: null,
        archived: false,
        fork: false,
        pushed_at: "2025-01-01T00:00:00Z",
        created_at: "2024-01-01T00:00:00Z",
      },
    ];
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => payload }));
    renderView(null);

    expect(screen.getByRole("status", { name: "loading" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 3, name: "from-browser" })).toBeInTheDocument();
    expect(screen.getByText("noDescription")).toBeInTheDocument();
  });

  it("shows a link to GitHub when the data can't be loaded at all", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    renderView(null);

    expect(await screen.findByText("error")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /errorAction/ })).toHaveAttribute(
      "href",
      `https://github.com/${openSource.username}?tab=repositories`
    );
  });
});
