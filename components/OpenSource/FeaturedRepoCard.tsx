"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowUpRight, BookMarked, BookOpen, Github, Globe } from "lucide-react";

import type { Repo } from "@/lib/github";
import BloodDrop from "@/components/Theme/BloodDrop";
import SmileyMark from "@/components/Theme/SmileyMark";
import PortalMark from "@/components/Theme/PortalMark";
import SaberMark from "@/components/Theme/SaberMark";
import SpiderMark from "@/components/Theme/SpiderMark";
import ElementTile from "@/components/Theme/ElementTile";
import RepoMeta from "./RepoMeta";
import { ArchivedBadge } from "./RepoCard";

const ELEMENT_SYMBOLS: Record<string, string> = {
  TypeScript: "Ts",
  JavaScript: "Js",
  Python: "Py",
  Rust: "Rs",
  Shell: "Sh",
  PowerShell: "Ps",
  "C#": "Cs",
  "C++": "Cp",
};

/** Two-letter "element" for a language, for the Breaking Bad tile. */
const elementSymbol = (language: string | null) =>
  !language ? "?" : (ELEMENT_SYMBOLS[language] ?? language.slice(0, 2));

/** Sites that document a package rather than present a product. */
const isDocsSite = (url: string) => /pkg\.go\.dev|docs\.rs|readthedocs|npmjs\.com/.test(url);

/** The repository's badge, dressed for the active skin. */
function RepoMark({ repo, index }: { repo: Repo; index: number }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="skin-not-chem flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--accent)]"
      >
        <BookMarked className="skin-default w-5 h-5" strokeWidth={1.75} />
        <BloodDrop className="skin-blood w-3.5 h-[18px]" />
        <SmileyMark className="skin-mentalist w-6 h-6" />
        <PortalMark className="skin-portal w-6 h-6" />
        <SaberMark className="skin-sith w-6 h-6" />
        <SpiderMark className="skin-spider w-7 h-7" />
      </span>
      <ElementTile
        symbol={elementSymbol(repo.language)}
        number={index + 1}
        size={44}
        rotate={index % 2 ? 4 : -4}
        className="skin-chem shrink-0"
      />
    </>
  );
}

/** Large card for a highlighted repository, with its topics and links. */
export default function FeaturedRepoCard({ repo, index }: { repo: Repo; index: number }) {
  const t = useTranslations("OpenSource");

  const links = [
    { href: repo.url, label: t("viewOnGithub"), icon: Github },
    ...(repo.homepage
      ? [
          isDocsSite(repo.homepage)
            ? { href: repo.homepage, label: t("docs"), icon: BookOpen }
            : { href: repo.homepage, label: t("visitSite"), icon: Globe },
        ]
      : []),
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 110, damping: 16, delay: index * 0.06 }}
      viewport={{ once: true, margin: "-40px" }}
      className="card card-hover flex h-full flex-col p-6 md:p-7"
    >
      <div className="flex items-start gap-4">
        <RepoMark repo={repo} index={index} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="display min-w-0 break-words text-xl md:text-2xl">
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--accent)] transition-colors"
              >
                {repo.name}
              </a>
            </h3>
            {repo.archived && <ArchivedBadge />}
          </div>
          <RepoMeta repo={repo} showLicense className="mt-1.5" />
        </div>
      </div>

      <p
        className={`mt-4 text-[15px] leading-relaxed text-pretty ${
          repo.description ? "text-[color:var(--muted-foreground)]" : "italic text-[color:var(--color-grey)]"
        }`}
      >
        {repo.description ?? t("noDescription")}
      </p>

      {repo.topics.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t("topics")}>
          {repo.topics.slice(0, 5).map((topic) => (
            <li
              key={topic}
              className="px-2.5 py-1 rounded-md border border-[color:var(--card-border)] text-xs font-medium text-[color:var(--muted-foreground)]"
            >
              {topic}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {links.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] text-xs font-medium text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
          >
            <Icon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            {label}
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        ))}
      </div>
    </motion.article>
  );
}
