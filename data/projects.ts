export type Milestone = { date: string; labelKey: string };

export type CaseStudy = {
  problemKey: string;
  approachKey: string;
  /** Left out when there is nothing measured to report yet. */
  outcomeKey?: string;
};

export type Project = {
  title: string;
  slug: string;
  descriptionKey: string;
  detailDescriptionKey: string;
  technologies: string[];
  image: string;
  buttons: { nameKey: string; to: string }[];
  screenshots: string[];
  startDate: string;
  milestones: Milestone[];
  featured?: boolean;
  caseStudy?: CaseStudy;
  /** Built at a company rather than on my own; shown next to the year. */
  company?: string;
};

const MEYA = "Meya Teknoloji";

export const projects: Project[] = [
  {
    title: "Meya Teknoloji",
    slug: "meya-teknoloji",
    descriptionKey: "meyaTeknoloji",
    detailDescriptionKey: "meyaTeknolojiDetail",
    technologies: ["Next.js", "React", "PostgreSQL", "Docker"],
    image: "/projects/meya-teknoloji/home.jpg",
    buttons: [{ nameKey: "visitSite", to: "https://meyateknoloji.com" }],
    screenshots: [
      "/projects/meya-teknoloji/home.jpg",
      "/projects/meya-teknoloji/solutions.jpg",
      "/projects/meya-teknoloji/projects.jpg",
      "/projects/meya-teknoloji/about.jpg",
    ],
    startDate: "2026-10",
    milestones: [],
    company: MEYA,
  },
  {
    title: "Meya Canvas",
    slug: "meya-canvas",
    descriptionKey: "meyaCanvas",
    detailDescriptionKey: "meyaCanvasDetail",
    technologies: ["Next.js", "React", "PostgreSQL", "Docker"],
    image: "/projects/meya-canvas/panel.jpg",
    buttons: [{ nameKey: "meyaPage", to: "https://meyateknoloji.com/projects/meya-canvas" }],
    screenshots: [
      "/projects/meya-canvas/panel.jpg",
      "/projects/meya-canvas/site-home.jpg",
      "/projects/meya-canvas/site-solutions.jpg",
      "/projects/meya-canvas/site-projects.jpg",
      "/projects/meya-canvas/site-about.jpg",
    ],
    startDate: "2026-10",
    milestones: [],
    caseStudy: {
      problemKey: "meyaCanvasProblem",
      approachKey: "meyaCanvasApproach",
    },
    company: MEYA,
  },
  {
    title: "Meyacove",
    slug: "meyacove",
    descriptionKey: "meyacove",
    detailDescriptionKey: "meyacoveDetail",
    technologies: [],
    image: "/projects/meyacove/cover.jpg",
    buttons: [{ nameKey: "meyaPage", to: "https://meyateknoloji.com/projects/meyacove" }],
    screenshots: [
      "/projects/meyacove/cover.jpg",
      "/projects/meyacove/inbox.jpg",
      "/projects/meyacove/calendar.jpg",
      "/projects/meyacove/inbox-dark.jpg",
      "/projects/meyacove/admin.jpg",
      "/projects/meyacove/domain.jpg",
      "/projects/meyacove/archive.jpg",
      "/projects/meyacove/tenants.jpg",
    ],
    startDate: "2026-11",
    milestones: [],
    caseStudy: {
      problemKey: "meyacoveProblem",
      approachKey: "meyacoveApproach",
    },
    company: MEYA,
  },
  {
    title: "Kasave",
    slug: "kasave",
    descriptionKey: "kasave",
    detailDescriptionKey: "kasaveDetail",
    technologies: ["Flutter", "Next.js"],
    image: "/projects/kasave/cover.jpg",
    buttons: [
      { nameKey: "visitSite", to: "https://kasave.vercel.app/" },
      { nameKey: "meyaPage", to: "https://meyateknoloji.com/projects/kasave" },
    ],
    screenshots: [
      "/projects/kasave/cover.jpg",
      "/projects/kasave/home.jpg",
      "/projects/kasave/features.jpg",
      "/projects/kasave/app.jpg",
      "/projects/kasave/faq.jpg",
      "/projects/kasave/contact.jpg",
    ],
    startDate: "2026-10",
    milestones: [],
    caseStudy: {
      problemKey: "kasaveProblem",
      approachKey: "kasaveApproach",
    },
    company: MEYA,
  },
  {
    title: "Pickin.co",
    slug: "pickin",
    descriptionKey: "pickin",
    detailDescriptionKey: "pickinDetail",
    technologies: ["Redis", "PostgreSQL", "Next.js", "Tailwind CSS"],
    image: "/PickinBanner.png",
    buttons: [{ nameKey: "visitSite", to: "https://pickin.co" }],
    screenshots: ["/PickinBanner.png", "/PickinBanner.png", "/PickinBanner.png"],
    startDate: "2024-03",
    milestones: [
      { date: "2024-03", labelKey: "pickinMilestone1" },
      { date: "2024-05", labelKey: "pickinMilestone2" },
      { date: "2024-07", labelKey: "pickinMilestone3" },
    ],
    featured: true,
    caseStudy: {
      problemKey: "pickinProblem",
      approachKey: "pickinApproach",
      outcomeKey: "pickinOutcome",
    },
  },
  {
    title: "Ticaret İstatistik",
    slug: "ticaret-istatistik",
    descriptionKey: "ticaretIstatistik",
    detailDescriptionKey: "ticaretIstatistikDetail",
    technologies: ["Next.js", "Tailwind CSS"],
    image: "/projects/ticaret-istatistik/home.jpg",
    buttons: [
      {
        nameKey: "github",
        to: "https://github.com/ticaretistatistik/ticaretistatistik.github.io",
      },
      { nameKey: "visitSite", to: "https://ticaretistatistik.github.io/" },
    ],
    screenshots: [
      "/projects/ticaret-istatistik/home.jpg",
      "/projects/ticaret-istatistik/sozluk.jpg",
      "/projects/ticaret-istatistik/araclar.jpg",
      "/projects/ticaret-istatistik/blog.jpg",
      "/projects/ticaret-istatistik/docs.jpg",
    ],
    startDate: "2023-10",
    milestones: [
      { date: "2023-10", labelKey: "ticaretMilestone1" },
      { date: "2023-12", labelKey: "ticaretMilestone2" },
    ],
  },
  {
    title: "Code Share",
    slug: "code-share",
    descriptionKey: "codeShare",
    detailDescriptionKey: "codeShareDetail",
    technologies: ["React", "Tailwind CSS"],
    image: "/codeshareme.gif",
    buttons: [{ nameKey: "visitSite", to: "https://codeshare.me/" }],
    screenshots: ["/codeshareme.gif", "/codeshareme.gif", "/codeshareme.gif"],
    startDate: "2023-07",
    milestones: [
      { date: "2023-07", labelKey: "codeshareMilestone1" },
      { date: "2023-09", labelKey: "codeshareMilestone2" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(maxCount = 3): Project[] {
  const flagged = projects.filter((p) => p.featured);
  if (flagged.length >= maxCount) return flagged.slice(0, maxCount);
  // Fallback: top up with the most recent projects so the section always fills
  const rest = projects
    .filter((p) => !p.featured)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
  return [...flagged, ...rest].slice(0, maxCount);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getRelatedProjects(slug: string, maxCount = 3): Project[] {
  const current = projects.find((p) => p.slug === slug);
  if (!current) return [];

  return projects
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      project: p,
      commonCount: p.technologies.filter((t) =>
        current.technologies.includes(t)
      ).length,
    }))
    .filter((entry) => entry.commonCount > 0)
    .sort((a, b) => b.commonCount - a.commonCount)
    .slice(0, maxCount)
    .map((entry) => entry.project);
}

export function getAllTechnologies(): string[] {
  const techSet = new Set<string>();
  for (const project of projects) {
    for (const tech of project.technologies) {
      techSet.add(tech);
    }
  }
  return Array.from(techSet).sort();
}
