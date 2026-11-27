"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

import BloodDrip from "@/components/Theme/BloodDrip";
import BloodDrop from "@/components/Theme/BloodDrop";

export default function EducationTimeline({ className = "" }: { className?: string }) {
  const t = useTranslations("Education");

  const education = [
    {
      school: t("items.university.school"),
      degree: t("items.university.degree"),
      date: t("items.university.date"),
      description: t("items.university.description"),
    },
    {
      school: t("items.highSchool.school"),
      degree: t("items.highSchool.degree"),
      date: t("items.highSchool.date"),
      description: t("items.highSchool.description"),
    },
  ];

  return (
    <section className={`w-full ${className}`}>
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="display text-3xl md:text-4xl mb-2 text-balance"
      >
        {t("title")}
      </motion.h2>
      <BloodDrip count={4} seed={41} maxLength={26} className="mb-8 h-7 w-28" />
      <div className="relative border-l border-[color:var(--card-border)] pl-8 space-y-10">
        {education.map((item, index) => {
          const isCurrent = item.date.includes(t("current"));
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="relative"
            >
              {isCurrent && (
                <span className="absolute w-3 h-3 rounded-full bg-[color:var(--accent)] opacity-60 animate-ping left-[-34px] top-[15px]" />
              )}
              <BloodDrop muted={!isCurrent} className="absolute left-[-35px] top-[9px] w-3.5 h-[19px]" />

              <div className="card card-hover p-6 md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <h3 className="display text-xl md:text-[1.35rem]">{item.school}</h3>
                  <span className="text-xs font-medium tabular text-[color:var(--muted-foreground)] tracking-wide">
                    {item.date}
                  </span>
                </div>
                <p className="text-sm font-medium text-[color:var(--accent)]">
                  {item.degree}
                </p>
                <p className="mt-3 text-[color:var(--muted-foreground)] leading-relaxed text-pretty">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
