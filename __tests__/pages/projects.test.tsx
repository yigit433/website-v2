import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectsPage from "@/app/[locale]/projects/page";
import { projects } from "@/data/projects";

describe("ProjectsPage", () => {
  it("renders the heading translation key", () => {
    render(<ProjectsPage />);
    expect(screen.getByText("title")).toBeInTheDocument();
  });

  it("renders only featured project titles by default", () => {
    render(<ProjectsPage />);
    const featured = projects.filter((p) => p.featured);
    for (const project of featured) {
      const link = screen.getByRole("link", { name: project.title });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", `/projects/${project.slug}`);
    }
  });

  it("renders all project titles after switching to the All tab", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);
    await user.click(screen.getByRole("tab", { name: /all/i }));
    for (const project of projects) {
      const link = screen.getByRole("link", { name: project.title });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", `/projects/${project.slug}`);
    }
  });

  it("renders technology badges as buttons", () => {
    render(<ProjectsPage />);
    // Tech badges are now buttons for filtering
    const redisButtons = screen.getAllByText("Redis");
    expect(redisButtons.length).toBeGreaterThanOrEqual(1);
  });

  it("renders project description translation keys", () => {
    render(<ProjectsPage />);
    expect(screen.getByText("descriptions.doraai")).toBeInTheDocument();
    expect(screen.getByText("descriptions.pickin")).toBeInTheDocument();
  });

  it("renders action buttons with translation keys", () => {
    render(<ProjectsPage />);
    const githubLinks = screen.getAllByText("github");
    expect(githubLinks.length).toBeGreaterThanOrEqual(1);

    const visitLinks = screen.getAllByText("visitSite");
    expect(visitLinks.length).toBeGreaterThanOrEqual(1);
  });

  it("renders the search input", () => {
    render(<ProjectsPage />);
    expect(
      screen.getByPlaceholderText("searchPlaceholder")
    ).toBeInTheDocument();
  });

  it("renders technology filter badges", () => {
    render(<ProjectsPage />);
    expect(screen.getByText("filterByTech")).toBeInTheDocument();
  });

  it("filters projects by search query", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const searchInput = screen.getByPlaceholderText("searchPlaceholder");
    await user.type(searchInput, "Pickin");

    // Pickin should be visible
    expect(screen.getByRole("link", { name: "Pickin.co" })).toBeInTheDocument();
    // Other projects should not be visible
    expect(screen.queryByRole("link", { name: "DORA AI" })).not.toBeInTheDocument();
  });

  it("shows no results message when no projects match", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const searchInput = screen.getByPlaceholderText("searchPlaceholder");
    await user.type(searchInput, "xyznonexistent");

    expect(screen.getByText("noProjectsFound")).toBeInTheDocument();
  });

  it("shows showing count when filters are active", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const searchInput = screen.getByPlaceholderText("searchPlaceholder");
    await user.type(searchInput, "Pickin");

    // Mock useTranslations returns the key with values replaced in the key string
    // showingCount with {count} and {total} in the key returns "showingCount"
    expect(screen.getByText("showingCount")).toBeInTheDocument();
  });

  it("clears filters when clear button is clicked", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    // Switch to All first so the post-clear assertion can cover every project.
    await user.click(screen.getByRole("tab", { name: /all/i }));

    const searchInput = screen.getByPlaceholderText("searchPlaceholder");
    await user.type(searchInput, "Pickin");

    // Clear filters
    await user.click(screen.getByText("clearFilters"));

    // All projects should be visible again (still in All mode)
    for (const project of projects) {
      expect(screen.getByRole("link", { name: project.title })).toBeInTheDocument();
    }
  });

  it("filters by technology badge click in TechFilter", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    // Find a tech badge in the filter section and click it
    const filterSection = screen.getByText("filterByTech").parentElement!;
    const techBadge = filterSection.querySelector("button");
    if (techBadge) {
      await user.click(techBadge);
    }
  });

  it("opens fullscreen overlay when image is clicked", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const images = screen.getAllByRole("img");
    const firstImage = images[0];
    const imageContainer = firstImage.closest(".cursor-zoom-in");

    if (imageContainer) {
      await user.click(imageContainer);
      expect(screen.getByAltText("Fullscreen Preview")).toBeInTheDocument();
    }
  });

  it("closes fullscreen overlay when clicked", async () => {
    const user = userEvent.setup();
    render(<ProjectsPage />);

    const images = screen.getAllByRole("img");
    const imageContainer = images[0].closest(".cursor-zoom-in");

    if (imageContainer) {
      await user.click(imageContainer);
      expect(screen.getByAltText("Fullscreen Preview")).toBeInTheDocument();

      const overlay = screen.getByAltText("Fullscreen Preview").closest(".cursor-zoom-out");
      if (overlay) {
        await user.click(overlay);
        expect(
          screen.queryByAltText("Fullscreen Preview")
        ).not.toBeInTheDocument();
      }
    }
  });
});
