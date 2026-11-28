"use client";

import { useTranslations } from "next-intl";
import { Search, X } from "lucide-react";
import { getAllTechnologies } from "@/data/projects";

interface TechFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedTechs: string[];
  onToggleTech: (tech: string) => void;
  onClearFilters: () => void;
}

export default function TechFilter({
  searchQuery,
  onSearchChange,
  selectedTechs,
  onToggleTech,
  onClearFilters,
}: TechFilterProps) {
  const t = useTranslations("Projects");
  const allTechs = getAllTechnologies();
  const hasActiveFilters = searchQuery.length > 0 || selectedTechs.length > 0;

  return (
    <div className="card p-3 md:p-4 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-5">
      <div className="relative lg:w-72 shrink-0">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[color:var(--muted-foreground)]"
          strokeWidth={1.75}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchPlaceholder")}
          className="w-full h-10 pl-10 pr-4 rounded-lg text-sm outline-none border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] text-[color:var(--foreground)] placeholder:text-[color:var(--muted-foreground)] transition-colors focus:border-[color:var(--accent-ring)]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)] mr-1">
          {t("filterByTech")}
        </span>
        {allTechs.map((tech) => {
          const isSelected = selectedTechs.includes(tech);
          return (
            <button
              key={tech}
              type="button"
              onClick={() => onToggleTech(tech)}
              aria-pressed={isSelected}
              className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors ${
                isSelected
                  ? "border-[color:var(--accent-ring)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                  : "border-[color:var(--card-border)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)]"
              }`}
            >
              {tech}
            </button>
          );
        })}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
          >
            <X className="w-3 h-3" strokeWidth={2} />
            {t("clearFilters")}
          </button>
        )}
      </div>
    </div>
  );
}
