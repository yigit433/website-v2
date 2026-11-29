import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import tr from "@/messages/tr.json";
import en from "@/messages/en.json";
import de from "@/messages/de.json";
import sq from "@/messages/sq.json";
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
    const current = getProjectBySlug("ticaret-istatistik")!;
    const related = getRelatedProjects("ticaret-istatistik");
    const common = related.map(
      (p) => p.technologies.filter((t) => current.technologies.includes(t)).length
    );
    // Pickin shares both of Ticaret's technologies (Next.js, Tailwind CSS); the rest share one.
    expect(related[0].slug).toBe("pickin");
    expect(common).toEqual([...common].sort((a, b) => b - a));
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

describe("project content", () => {
  const locales = { tr, en, de, sq };

  it.each(Object.entries(locales))("has every project's copy in %s", (_, messages) => {
    const m = messages.Projects as Record<string, unknown> & {
      descriptions: Record<string, string>;
      detailDescriptions: Record<string, string>;
      caseStudies: Record<string, string>;
      milestones: Record<string, string>;
    };
    for (const p of projects) {
      expect(m.descriptions[p.descriptionKey], p.slug).toBeTruthy();
      expect(m.detailDescriptions[p.detailDescriptionKey], p.slug).toBeTruthy();
      for (const btn of p.buttons) expect(m[btn.nameKey], `${p.slug} ${btn.nameKey}`).toBeTruthy();
      for (const ms of p.milestones) expect(m.milestones[ms.labelKey], p.slug).toBeTruthy();
      const cs = p.caseStudy;
      if (cs) {
        for (const key of [cs.problemKey, cs.approachKey, cs.outcomeKey].filter(Boolean)) {
          expect(m.caseStudies[key!], `${p.slug} ${key}`).toBeTruthy();
        }
      }
    }
  });

  it("points every project at images that exist", () => {
    for (const p of projects) {
      for (const src of [p.image, ...p.screenshots]) {
        expect(existsSync(join(process.cwd(), "public", src)), src).toBe(true);
      }
    }
  });

  it("includes Meya Teknoloji's site and products", () => {
    const meya = projects.filter((p) => p.company === "Meya Teknoloji").map((p) => p.slug);
    expect(meya).toEqual(["meya-teknoloji", "meya-canvas", "meyacove", "kasave"]);
  });
});
