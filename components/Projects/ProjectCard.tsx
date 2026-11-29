"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  index: number;
  /** Featured layout: image and text side by side across the full row. */
  wide?: boolean;
  selectedTechs: string[];
  onToggleTech: (tech: string) => void;
};

export default function ProjectCard({ project, index, wide = false, selectedTechs, onToggleTech }: Props) {
  const t = useTranslations("Projects");
  const href = `/projects/${project.slug}`;
  // Placeholder links ("#") are not real destinations, so they are not rendered.
  const links = project.buttons.filter((btn) => btn.to !== "#");

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -3 }}
      className={`card card-hover group overflow-hidden flex flex-col ${
        wide ? "md:col-span-2 md:flex-row" : ""
      }`}
    >
      <Link
        href={href}
        aria-hidden="true"
        tabIndex={-1}
        className={`relative block shrink-0 overflow-hidden border-[color:var(--card-border)] aspect-[16/9] ${
          wide ? "border-b md:border-b-0 md:border-r md:aspect-auto md:w-[56%] md:min-h-[340px]" : "border-b"
        }`}
      >
        <span aria-hidden="true" className="skin-blood evidence-tag hand absolute right-3 top-3 z-10 rotate-3">
          № {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="skin-mentalist case-tag hand absolute right-3 top-0 z-10">
          № {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="skin-chem lab-tag hand absolute right-3 top-3 z-10 -rotate-2">
          № {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="skin-sith sith-tag absolute right-3 top-3 z-10">
          TK-{String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="skin-spider comic-tag absolute right-3 top-3 z-10">
          #{String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="skin-portal dimension-tag hand absolute right-3 top-3 z-10 rotate-2">
          C-{String(index + 1).padStart(2, "0")}
        </span>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={wide ? "(min-width: 768px) 56vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className={`flex flex-1 flex-col p-6 ${wide ? "md:p-8" : "md:p-7"}`}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium tabular tracking-wide text-[color:var(--muted-foreground)]">
            {project.startDate.slice(0, 4)}
            {project.company && ` · ${project.company}`}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium text-[color:var(--accent)] bg-[color:var(--accent-soft)] border border-[color:var(--accent-ring)]">
              <Star className="w-3 h-3" strokeWidth={2} />
              {t("featured")}
            </span>
          )}
        </div>

        <h2 className={`display mt-2 text-balance ${wide ? "text-2xl md:text-3xl" : "text-2xl"}`}>
          <Link href={href} className="hover:text-[color:var(--accent)] transition-colors">
            {project.title}
          </Link>
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
          {t(`descriptions.${project.descriptionKey}`)}
        </p>

        {project.technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => {
              const active = selectedTechs.includes(tech);
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => onToggleTech(tech)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors ${
                    active
                      ? "border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                      : "border-[color:var(--card-border)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)]"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={href}
            className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--accent)]"
          >
            {t("viewDetails")}
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5"
              strokeWidth={2}
            />
          </Link>
          {links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {links.map((btn) => (
                <a
                  key={btn.to}
                  href={btn.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] text-xs font-medium text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
                >
                  {t(btn.nameKey)}
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
