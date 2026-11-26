"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import type { Project } from "@/data/projects";
import ScreenshotGallery from "./ScreenshotGallery";
import GalleryLightbox from "./GalleryLightbox";
import ProjectTimeline from "./ProjectTimeline";
import RelatedProjects from "./RelatedProjects";
import CaseStudy from "./CaseStudy";

export default function ProjectDetailClient({ project }: { project: Project }) {
  const t = useTranslations("Projects");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Duplicate entries would show identical thumbnails, so keep each image once.
  const uniqueScreenshots = Array.from(new Set(project.screenshots));
  const screenshotsToShow =
    uniqueScreenshots.length > 0 ? uniqueScreenshots : [project.image];

  return (
    <section className="py-16 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" strokeWidth={1.75} />
          {t("backToProjects")}
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.05 }}
        className="mb-10"
      >
        <ScreenshotGallery
          screenshots={screenshotsToShow}
          title={project.title}
          onOpenLightbox={(index) => setLightboxIndex(index)}
        />
      </motion.div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <GalleryLightbox
            screenshots={screenshotsToShow}
            initialIndex={lightboxIndex}
            title={project.title}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.15 }}
        className="display text-4xl md:text-5xl mb-4 text-balance"
      >
        {project.title}
      </motion.h1>

      <div className="flex flex-wrap gap-2 mb-10">
        {project.technologies.map((tech, i) => (
          <motion.span
            key={tech}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.035 }}
            className="px-2.5 py-1 text-xs font-medium rounded-md border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--muted-foreground)]"
          >
            {tech}
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.3 }}
        className="card p-7 md:p-8 mb-10"
      >
        <h2 className="display text-xl md:text-2xl mb-3">{t("aboutProject")}</h2>
        <p className="leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
          {t(`detailDescriptions.${project.detailDescriptionKey}`)}
        </p>
      </motion.div>

      {project.caseStudy && <CaseStudy caseStudy={project.caseStudy} />}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.4 }}
        className="flex flex-wrap gap-3 mb-14"
      >
        {project.buttons.map((btn, idx) => (
          <a
            key={btn.to}
            href={btn.to}
            target="_blank"
            rel="noopener noreferrer"
            className={idx === 0 ? "btn btn-primary" : "btn"}
          >
            {t(btn.nameKey)}
          </a>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 14, delay: 0.6 }}
        className="mb-12"
      >
        <ProjectTimeline
          startDate={project.startDate}
          milestones={project.milestones}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 14, delay: 0.7 }}
      >
        <RelatedProjects currentSlug={project.slug} />
      </motion.div>
    </section>
  );
}
