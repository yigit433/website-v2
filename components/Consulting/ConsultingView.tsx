"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

import Config from "@/yigit433.config";
import { Link } from "@/i18n/navigation";
import { consultingServices, consultingSteps } from "@/data/consulting";
import SectionUnderline from "@/components/Theme/SectionUnderline";
import ToolChips from "./ToolChips";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/** Email and contact-page buttons, used at the top and bottom of the page. */
function ContactButtons() {
  const t = useTranslations("Consulting");
  const mailto = `mailto:${Config.personal.email}?subject=${encodeURIComponent(t("mailSubject"))}`;
  return (
    <div className="flex flex-wrap gap-3">
      <a href={mailto} className="btn btn-primary">
        <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        {t("ctaEmail")}
      </a>
      <Link href="/contact" className="btn">
        {t("ctaContact")}
        <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function ConsultingView() {
  const t = useTranslations("Consulting");

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <h1 className="display text-4xl md:text-5xl text-balance">{t("title")}</h1>
        <SectionUnderline seed={91} className="mt-2" />
        <p className="mt-3 text-base md:text-lg leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
          {t("subtitle")}
        </p>
        <div className="mt-6">
          <ContactButtons />
        </div>
      </motion.header>

      <section className="mt-16" aria-labelledby="consulting-services">
        <h2 id="consulting-services" className="display text-2xl md:text-3xl">
          {t("servicesTitle")}
        </h2>
        <SectionUnderline seed={93} className="mt-1" />
        <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {consultingServices.map(({ id, icon: Icon }, i) => (
            <motion.li key={id} {...reveal(i * 0.06)} className="card p-6 md:p-7 flex gap-5">
              <span
                aria-hidden="true"
                className="grid place-items-center shrink-0 w-11 h-11 rounded-xl text-[color:var(--accent)] bg-[color:var(--accent-soft)] border border-[color:var(--accent-ring)]"
              >
                <Icon className="w-5 h-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold tracking-tight">{t(`services.${id}.title`)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
                  {t(`services.${id}.description`)}
                </p>
                <p className="mt-3 text-xs font-medium text-[color:var(--foreground)]/75">
                  {t(`services.${id}.methods`)}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6">
        <motion.section {...reveal()} className="card p-6 md:p-7" aria-labelledby="consulting-tools">
          <h2 id="consulting-tools" className="display text-2xl">
            {t("toolsTitle")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
            {t("toolsDescription")}
          </p>
          <ToolChips label={t("toolsTitle")} className="mt-5" />
        </motion.section>

        <motion.section {...reveal(0.06)} className="card p-6 md:p-7" aria-labelledby="consulting-process">
          <h2 id="consulting-process" className="display text-2xl">
            {t("processTitle")}
          </h2>
          <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {consultingSteps.map((id, i) => (
              <li key={id} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="grid place-items-center shrink-0 w-7 h-7 rounded-full text-xs font-semibold tabular text-[color:var(--accent)] bg-[color:var(--accent-soft)] border border-[color:var(--accent-ring)]"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{t(`steps.${id}.title`)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
                    {t(`steps.${id}.description`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </motion.section>
      </div>

      <motion.section
        {...reveal()}
        className="card mt-16 p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6"
        aria-labelledby="consulting-cta"
      >
        <div className="max-w-xl">
          <h2 id="consulting-cta" className="display text-2xl md:text-3xl text-balance">
            {t("ctaTitle")}
          </h2>
          <p className="mt-2 text-sm md:text-base text-[color:var(--muted-foreground)] text-pretty">
            {t("ctaDescription")}
          </p>
        </div>
        <ContactButtons />
      </motion.section>
    </section>
  );
}
