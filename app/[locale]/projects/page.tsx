"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { projects } from "@/data/projects";
import TechFilter from "@/components/Projects/TechFilter";

const featuredCount = projects.filter((p) => p.featured).length;

// Stable sort: featured come first in All mode, preserving original order otherwise
const sortedProjects = [...projects].sort((a, b) => {
  if (a.featured === b.featured) return 0;
  return a.featured ? -1 : 1;
});

export default function ProjectsPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);
  const t = useTranslations("Projects");

  const filteredProjects = useMemo(() => {
    const base = showAll
      ? sortedProjects
      : sortedProjects.filter((p) => p.featured);

    return base.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTech =
        selectedTechs.length === 0 ||
        selectedTechs.every((tech) => p.technologies.includes(tech));
      return matchesSearch && matchesTech;
    });
  }, [searchQuery, selectedTechs, showAll]);

  const handleToggleTech = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedTechs([]);
  };

  const hasActiveFilters = searchQuery.length > 0 || selectedTechs.length > 0;

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="display text-4xl md:text-5xl mb-8 text-balance"
      >
        {t("title")}
      </motion.h2>

      <div
        role="tablist"
        aria-label={t("title")}
        className="inline-flex items-center gap-1 p-1 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] mb-8"
      >
        <button
          role="tab"
          type="button"
          aria-selected={!showAll}
          onClick={() => setShowAll(false)}
          className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            !showAll
              ? "text-[color:var(--foreground)]"
              : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
          }`}
        >
          {!showAll && (
            <motion.span
              layoutId="projects-tab-active"
              className="absolute inset-0 rounded-lg bg-[color:var(--accent-soft)] border border-[color:var(--accent-ring)]"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            {t("featured")}
            <span className="text-[11px] tabular text-[color:var(--muted-foreground)]">
              {featuredCount}
            </span>
          </span>
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={showAll}
          onClick={() => setShowAll(true)}
          className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            showAll
              ? "text-[color:var(--foreground)]"
              : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
          }`}
        >
          {showAll && (
            <motion.span
              layoutId="projects-tab-active"
              className="absolute inset-0 rounded-lg bg-[color:var(--accent-soft)] border border-[color:var(--accent-ring)]"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            {t("all")}
            <span className="text-[11px] tabular text-[color:var(--muted-foreground)]">
              {projects.length}
            </span>
          </span>
        </button>
      </div>

      <TechFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedTechs={selectedTechs}
        onToggleTech={handleToggleTech}
        onClearFilters={handleClearFilters}
      />

      {filteredProjects.length > 0 && hasActiveFilters && (
        <p className="text-sm text-[color:var(--muted-foreground)] mb-6 tabular">
          {t("showingCount", {
            count: filteredProjects.length,
            total: showAll ? projects.length : featuredCount,
          })}
        </p>
      )}

      {filteredProjects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4 py-20 text-center"
        >
          <p className="text-[color:var(--muted-foreground)]">
            {t("noProjectsFound")}
          </p>
          {!showAll && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="btn"
            >
              {t("searchInAll")}
            </button>
          )}
        </motion.div>
      ) : (
        <div key={showAll ? "all" : "featured"} className="space-y-20">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 110, damping: 16, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-60px" }}
              className={`md:flex md:items-center gap-10 ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}
            >
              {project.image && (
                <div className="md:w-1/2 w-full">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-2xl cursor-zoom-in border border-[color:var(--card-border)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-shadow"
                    onClick={() => setSelectedImage(project.image)}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={720}
                      height={405}
                      className="w-full h-auto object-cover"
                    />
                  </motion.div>
                </div>
              )}

              <div className="md:w-1/2 mt-6 md:mt-0">
                <h3 className="display text-2xl md:text-3xl mb-3 text-balance">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-[color:var(--accent)] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-[color:var(--muted-foreground)] leading-relaxed mb-5 text-pretty">
                  {t(`descriptions.${project.descriptionKey}`)}
                </p>

                <div className="flex flex-wrap gap-2 text-xs font-medium mb-6">
                  {project.technologies.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => handleToggleTech(tech)}
                      className={`px-2.5 py-1 rounded-md border transition-colors ${
                        selectedTechs.includes(tech)
                          ? "border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                          : "border-[color:var(--card-border)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)]"
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.buttons?.map((btn, idx) => (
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
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-[rgba(14,20,32,0.85)] backdrop-blur-md flex items-center justify-center cursor-zoom-out p-6"
            onClick={() => setSelectedImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl w-full"
            >
              <Image
                src={selectedImage}
                alt="Fullscreen Preview"
                width={1400}
                height={787}
                className="rounded-2xl shadow-[var(--shadow-lg)] w-full h-auto"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
