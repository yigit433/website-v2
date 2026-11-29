"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

import type { CaseStudy as CaseStudyData } from "@/data/projects";

type Block = {
  num: string;
  labelKey: "problemTitle" | "approachTitle" | "outcomeTitle";
  contentKey: string;
};

export default function CaseStudy({ caseStudy }: { caseStudy: CaseStudyData }) {
  const t = useTranslations("Projects");

  const blocks: Block[] = [
    { num: "01", labelKey: "problemTitle", contentKey: caseStudy.problemKey },
    { num: "02", labelKey: "approachTitle", contentKey: caseStudy.approachKey },
    ...(caseStudy.outcomeKey
      ? [{ num: "03", labelKey: "outcomeTitle", contentKey: caseStudy.outcomeKey } as const]
      : []),
  ];

  return (
    <section className="mb-12">
      <motion.h2
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="display text-xl md:text-2xl mb-8"
      >
        {t("caseStudyTitle")}
      </motion.h2>

      <div className="flex flex-col gap-6">
        {blocks.map((block, i) => (
          <motion.div
            key={block.num}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, margin: "-40px" }}
            className="card p-6 md:p-7 flex flex-col sm:flex-row sm:gap-8"
          >
            <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1 sm:min-w-[96px] mb-4 sm:mb-0">
              <span className="display text-3xl md:text-4xl tabular text-[color:var(--accent)] leading-none">
                {block.num}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
                {t(`caseStudy.${block.labelKey}`)}
              </span>
            </div>
            <p className="text-[color:var(--foreground)]/95 leading-relaxed text-pretty flex-1">
              {t(`caseStudies.${block.contentKey}`)}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
