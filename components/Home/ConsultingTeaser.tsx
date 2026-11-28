"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { consultingServices } from "@/data/consulting";
import SectionUnderline from "@/components/Theme/SectionUnderline";
import ToolChips from "@/components/Consulting/ToolChips";

/** Home page band pointing to the statistics consulting page. */
export default function ConsultingTeaser() {
  const t = useTranslations("Consulting");

  return (
    <motion.section
      className="w-full max-w-6xl mx-auto px-6 mt-24"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="home-consulting"
    >
      <div className="card p-7 md:p-10 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-8 lg:gap-12 items-center">
        <div className="flex flex-col gap-2">
          <h2 id="home-consulting" className="display text-3xl md:text-4xl text-balance">
            {t("title")}
          </h2>
          <SectionUnderline seed={95} className="-mt-1" />
          <p className="text-[color:var(--muted-foreground)] text-sm md:text-base text-pretty">
            {t("homeDescription")}
          </p>
          <ToolChips label={t("toolsTitle")} className="mt-3" />
          <Link
            href="/consulting"
            className="mt-4 self-start inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors group"
          >
            {t("homeLink")}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
          </Link>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {consultingServices.map(({ id, icon: Icon }) => (
            <li
              key={id}
              className="flex items-start gap-3 rounded-xl p-4 border border-[color:var(--card-border)] bg-[color:var(--card-bg)]"
            >
              <Icon
                className="w-5 h-5 mt-0.5 shrink-0 text-[color:var(--accent)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{t(`services.${id}.title`)}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[color:var(--muted-foreground)]">
                  {t(`services.${id}.short`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
