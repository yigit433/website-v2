import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectsPage from "@/app/[locale]/projects/page";
import { projects } from "@/data/projects";

describe("ProjectsPage", () => {
  it("renders the page heading and subtitle", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "title" })).toBeInTheDocument();
    expect(screen.getByText("subtitle")).toBeInTheDocument();
  });

  it("renders every project title as a link to its detail page", () => {
    render(<ProjectsPage />);
    for (const project of projects) {
      const link = screen.getByRole("link", { name: project.title });
      expect(link).toHaveAttribute("href", `/projects/${project.slug}`);
    }
  });

  it("lists featured projects first", () => {
    render(<ProjectsPage />);
    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    const firstNonFeatured = titles.findIndex(
      (title) => !projects.find((p) => p.title === title)?.featured
    );
    const lastFeatured = titles.findLastIndex(
      (title) => projects.find((p) => p.title === title)?.featured
    );
    expect(lastFeatured).toBeLessThan(firstNonFeatured);
  });

  it("marks featured projects with a badge", () => {
    render(<ProjectsPage />);
    const featuredCount = projects.filter((p) => p.featured).length;
    expect(screen.getAllByText("featured")).toHaveLength(featuredCount);
  });

  it("links project images and the details link to the detail page", () => {
    const { container } = render(<ProjectsPage />);
    for (const project of projects) {
      const links = container.querySelectorAll(`a[href="/projects/${project.slug}"]`);
      // image + title + "view details"
      expect(links.length).toBe(3);
    }
  });

  it("renders technology badges as buttons", () => {
    render(<ProjectsPage />);
    const redisButtons = screen.getAllByText("Redis");
    expect(redisButtons.length).toBeGreaterThanOrEqual(1);
  });

  it("renders project description translation keys", () => {
    render(<ProjectsPage />);
    expect(screen.getByText("descriptions.pickin")).toBeInTheDocument();
    expect(screen.getByText("descriptions.ticaretIstatistik")).toBeInTheDocument();
  });

  it("renders action buttons with translation keys", () => {
    render(<ProjectsPage />);
    expect(screen.getAllByText("github").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("visitSite").length).toBeGreaterThanOrEqual(1);
  });

  it("renders the search input", () => {
    render(<ProjectsPage />);
    expect(screen.getByPlaceholderText("searchPlaceholder")).toBeInTheDocument();
  });

  it("renders technology filter badges", () => {
    render(<ProjectsPage />);
    expect(screen.getByText("filterByTech")).toBeInTheDocument();
  });

  it("filters projects by search query", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    await user.type(screen.getByPlaceholderText("searchPlaceholder"), "Pickin");

    expect(screen.getByRole("link", { name: "Pickin.co" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Code Share" })).not.toBeInTheDocument();
  });

  it("filters projects by technology", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const filterSection = screen.getByText("filterByTech").parentElement!;
    const redis = Array.from(filterSection.querySelectorAll("button")).find(
      (b) => b.textContent === "Redis"
    )!;
    await user.click(redis);

    expect(redis).toHaveAttribute("aria-pressed", "true");
    for (const project of projects) {
      const link = screen.queryByRole("link", { name: project.title });
      if (project.technologies.includes("Redis")) {
        expect(link).toBeInTheDocument();
      } else {
        expect(link).not.toBeInTheDocument();
      }
    }
  });

  it("shows a no results message with a clear button when nothing matches", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    await user.type(screen.getByPlaceholderText("searchPlaceholder"), "xyznonexistent");

    expect(screen.getByText("noProjectsFound")).toBeInTheDocument();
    const clearButtons = screen.getAllByText("clearFilters");
    await user.click(clearButtons[clearButtons.length - 1]);
    for (const project of projects) {
      expect(screen.getByRole("link", { name: project.title })).toBeInTheDocument();
    }
  });

  it("shows the showing count when filters are active", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    await user.type(screen.getByPlaceholderText("searchPlaceholder"), "Pickin");

    expect(screen.getByText("showingCount")).toBeInTheDocument();
  });

  it("clears filters when the clear button is clicked", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    await user.type(screen.getByPlaceholderText("searchPlaceholder"), "Pickin");
    await user.click(screen.getByText("clearFilters"));

    for (const project of projects) {
      expect(screen.getByRole("link", { name: project.title })).toBeInTheDocument();
    }
  });
});
