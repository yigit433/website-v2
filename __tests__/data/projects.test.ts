import { describe, it, expect } from "vitest";
import {
  getRelatedProjects,
  getAllTechnologies,
  getProjectBySlug,
  getAllProjectSlugs,
  projects,
} from "@/data/projects";

describe("getRelatedProjects", () => {
  it("returns projects with shared technologies", () => {
    const related = getRelatedProjects("pickin");
    expect(related.length).toBeGreaterThan(0);
    related.forEach((p) => {
      expect(p.slug).not.toBe("pickin");
    });
  });

  it("returns at most maxCount projects", () => {
    const related = getRelatedProjects("pickin", 2);
    expect(related.length).toBeLessThanOrEqual(2);
  });

  it("returns empty array for unknown slug", () => {
    const related = getRelatedProjects("nonexistent");
    expect(related).toEqual([]);
  });

  it("sorts by number of common technologies (descending)", () => {
    const related = getRelatedProjects("ticaret-istatistik");
    // Ticaret has: Next.js, Tailwind CSS
    // Pickin has: Redis, PostgreSQL, Next.js, Tailwind CSS → 2 common
    // Code Share has: React, Tailwind CSS → 1 common
    expect(related.map((p) => p.slug)).toEqual(["pickin", "code-share"]);
  });

  it("excludes projects with zero common technologies", () => {
    const related = getRelatedProjects("pickin");
    related.forEach((p) => {
      const pickinProject = projects.find((pr) => pr.slug === "pickin")!;
      const commonTechs = p.technologies.filter((t) =>
        pickinProject.technologies.includes(t)
      );
      expect(commonTechs.length).toBeGreaterThan(0);
    });
  });
});

describe("getAllTechnologies", () => {
  it("returns a sorted array of unique technologies", () => {
    const techs = getAllTechnologies();
    expect(techs.length).toBeGreaterThan(0);

    // Check sorted
    const sorted = [...techs].sort();
    expect(techs).toEqual(sorted);

    // Check unique
    const unique = [...new Set(techs)];
    expect(techs).toEqual(unique);
  });

  it("includes technologies from multiple projects", () => {
    const techs = getAllTechnologies();
    expect(techs).toContain("Tailwind CSS");
    expect(techs).toContain("Next.js");
    expect(techs).toContain("Redis");
    expect(techs).toContain("React");
  });
});

describe("getProjectBySlug", () => {
  it("returns the correct project", () => {
    const project = getProjectBySlug("pickin");
    expect(project).toBeDefined();
    expect(project!.title).toBe("Pickin.co");
  });

  it("returns undefined for unknown slug", () => {
    expect(getProjectBySlug("nonexistent")).toBeUndefined();
  });
});

describe("getAllProjectSlugs", () => {
  it("returns all project slugs", () => {
    const slugs = getAllProjectSlugs();
    expect(slugs).toHaveLength(projects.length);
    expect(slugs).toContain("pickin");
    expect(slugs).toContain("ticaret-istatistik");
    expect(slugs).not.toContain("dora-ai");
  });
});
