export type EmploymentType =
  | "internship"
  | "selfEmployed"
  | "partTime"
  | "fullTime"
  | "contract"
  | "freelance";

export type WorkMode = "onSite" | "hybrid" | "remote";

export type ExperienceRole = {
  /** Translation key under `Experience.roles.<key>` ({ title, description? }). */
  key: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM"; omit for a current role. */
  end?: string;
  /** Per-role employment type, when it differs between roles of one company. */
  employmentType?: EmploymentType;
  hasDescription?: boolean;
};

export type ExperienceGroup = {
  company: string;
  /** Path under /public to the company logo; falls back to a briefcase icon. */
  logo?: string;
  /** The logo is already a filled square tile (no white backdrop or padding). */
  logoFullBleed?: boolean;
  employmentType?: EmploymentType;
  /** Translation key under `Experience.locations`. */
  location?: "istanbul" | "london";
  workMode?: WorkMode;
  /** Newest role first. */
  roles: ExperienceRole[];
};

// Order follows the LinkedIn profile.
export const experience: ExperienceGroup[] = [
  {
    company: "İstanbul Ticaret Odası (İTO)",
    logo: "/logos/ito.png",
    employmentType: "internship",
    location: "istanbul",
    workMode: "onSite",
    roles: [
      { key: "itoLongTerm", start: "2026-10", hasDescription: true },
      { key: "itoSummer", start: "2026-08", end: "2026-10", hasDescription: true },
    ],
  },
  {
    company: "Meya Teknoloji",
    logo: "/logos/meya-teknoloji.png",
    logoFullBleed: true,
    employmentType: "selfEmployed",
    location: "istanbul",
    workMode: "hybrid",
    roles: [
      { key: "meyaArchitect", start: "2026-10", hasDescription: true },
      { key: "meyaCofounder", start: "2026-10", hasDescription: true },
    ],
  },
  {
    company: "İstatistik Topluluğu",
    logo: "/logos/istatistik-toplulugu.png",
    logoFullBleed: true,
    location: "istanbul",
    workMode: "onSite",
    roles: [
      { key: "statsPresident", start: "2026-08", hasDescription: true },
      { key: "statsDataHead", start: "2025-07", end: "2026-08", hasDescription: true },
      { key: "statsItHead", start: "2024-10", end: "2025-07", hasDescription: true },
    ],
  },
  {
    company: "T.C. Aile ve Sosyal Hizmetler Bakanlığı",
    logo: "/logos/aile-bakanligi.png",
    employmentType: "partTime",
    location: "istanbul",
    workMode: "onSite",
    roles: [
      { key: "archiveOfficer", start: "2026-06", end: "2026-08", hasDescription: true },
    ],
  },
  {
    company: "Code Share",
    location: "london",
    workMode: "remote",
    roles: [
      { key: "codeSharePartner", start: "2020-08", end: "2025-05", employmentType: "fullTime" },
      { key: "codeShareDev", start: "2019-06", end: "2023-06", employmentType: "contract" },
    ],
  },
  {
    company: "Konda Araştırma ve Danışmanlık",
    employmentType: "freelance",
    location: "istanbul",
    workMode: "onSite",
    roles: [
      { key: "kondaInterviewer", start: "2025-01", end: "2025-01", hasDescription: true },
    ],
  },
];

export function isCurrentRole(role: ExperienceRole): boolean {
  return !role.end;
}

export function isCurrentGroup(group: ExperienceGroup): boolean {
  return group.roles.some(isCurrentRole);
}
