"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import type { Milestone } from "@/data/projects";

interface ProjectTimelineProps {
  startDate: string;
  milestones: Milestone[];
}

export default function ProjectTimeline({
  startDate,
  milestones,
}: ProjectTimelineProps) {
  const t = useTranslations("Projects");

  if (milestones.length === 0) return null;

  const lastIndex = milestones.length - 1;

  return (
    <div>
      <h2 className="display text-xl md:text-2xl mb-6 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-[color:var(--accent)]" strokeWidth={1.75} />
        {t("projectTimeline")}
      </h2>

      <div className="relative border-l border-[color:var(--card-border)] pl-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="absolute w-3 h-3 rounded-full bg-[color:var(--color-grey)] ring-4 ring-[color:var(--background)] left-[-34px] top-3.5" />
          <div className="card p-5">
            <span className="text-xs font-medium tabular text-[color:var(--muted-foreground)] tracking-wide">
              {startDate}
            </span>
            <p className="text-sm mt-1 text-[color:var(--foreground)]">{t("timelineStart")}</p>
          </div>
        </motion.div>

        {milestones.map((milestone, index) => {
          const isLast = index === lastIndex;
          return (
            <motion.div
              key={milestone.labelKey}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: (index + 1) * 0.1 }}
              className="relative"
            >
              {isLast && (
                <span className="absolute w-3 h-3 rounded-full bg-[color:var(--accent)] opacity-60 animate-ping left-[-34px] top-3.5" />
              )}
              <div
                className={`absolute w-3 h-3 rounded-full ring-4 ring-[color:var(--background)] left-[-34px] top-3.5 ${
                  isLast ? "bg-[color:var(--accent)]" : "bg-[color:var(--color-grey)]"
                }`}
              />
              <div className="card p-5">
                <span className={`text-xs font-medium tabular tracking-wide ${isLast ? "text-[color:var(--accent)]" : "text-[color:var(--muted-foreground)]"}`}>
                  {milestone.date}
                </span>
                <p className="text-sm mt-1 text-[color:var(--foreground)]">
                  {t(`milestones.${milestone.labelKey}`)}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
