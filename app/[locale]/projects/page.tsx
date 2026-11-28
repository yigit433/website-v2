"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { X } from "lucide-react";

import { projects } from "@/data/projects";
import TechFilter from "@/components/Projects/TechFilter";
import ProjectCard from "@/components/Projects/ProjectCard";

// Featured first, then newest first.
const sortedProjects = [...projects].sort(
  (a, b) =>
    Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
    b.startDate.localeCompare(a.startDate)
);

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const t = useTranslations("Projects");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return sortedProjects.filter((p) => {
      const matchesSearch = !query || p.title.toLowerCase().includes(query);
      const matchesTech =
        selectedTechs.length === 0 ||
        selectedTechs.every((tech) => p.technologies.includes(tech));
      return matchesSearch && matchesTech;
    });
  }, [searchQuery, selectedTechs]);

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
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <h1 className="display text-4xl md:text-5xl text-balance">{t("title")}</h1>
        <p className="mt-3 text-base md:text-lg leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
          {t("subtitle")}
        </p>
      </motion.header>

      <div className="mt-8 mb-10">
        <TechFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedTechs={selectedTechs}
          onToggleTech={handleToggleTech}
          onClearFilters={handleClearFilters}
        />
      </div>

      {filteredProjects.length > 0 && hasActiveFilters && (
        <p className="text-sm text-[color:var(--muted-foreground)] mb-6 tabular">
          {t("showingCount", {
            count: filteredProjects.length,
            total: projects.length,
          })}
        </p>
      )}

      {filteredProjects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card flex flex-col items-center gap-4 py-16 px-6 text-center"
        >
          <p className="text-[color:var(--muted-foreground)]">{t("noProjectsFound")}</p>
          <button type="button" onClick={handleClearFilters} className="btn">
            <X className="w-4 h-4" strokeWidth={2} />
            {t("clearFilters")}
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              wide={Boolean(project.featured)}
              selectedTechs={selectedTechs}
              onToggleTech={handleToggleTech}
            />
          ))}
        </div>
      )}
    </section>
  );
}
