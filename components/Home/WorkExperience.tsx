"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

import {
  experience,
  isCurrentGroup,
  isCurrentRole,
  type ExperienceGroup,
  type ExperienceRole,
} from "@/data/experience";
import { formatMonth } from "@/lib/format_month";
import CompanyLogo from "@/components/Home/CompanyLogo";
import BloodDrop from "@/components/Theme/BloodDrop";
import SmileyMark from "@/components/Theme/SmileyMark";
import HexMark from "@/components/Theme/HexMark";
import PortalMark from "@/components/Theme/PortalMark";
import KyberMark from "@/components/Theme/KyberMark";
import WebMark from "@/components/Theme/WebMark";
import SectionUnderline from "@/components/Theme/SectionUnderline";

const INITIAL_VISIBLE = 4;

function RoleItem({ role, locale }: { role: ExperienceRole; locale: string }) {
  const t = useTranslations("Experience");
  const current = isCurrentRole(role);

  const start = formatMonth(role.start, locale);
  const range = current
    ? `${start} – ${t("present")}`
    : role.end === role.start
      ? start
      : `${start} – ${formatMonth(role.end!, locale)}`;

  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className={`absolute left-[-25px] sm:left-[-29px] top-[7px] w-2 h-2 rounded-full ring-4 ring-[color:var(--card-bg)] ${
          current ? "bg-[color:var(--accent)]" : "bg-[color:var(--color-grey)]"
        }`}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 className="text-[15px] font-semibold tracking-tight text-[color:var(--foreground)]">
          {t(`roles.${role.key}.title`)}
        </h4>
        <span
          className={`text-xs font-medium tabular tracking-wide ${
            current ? "text-[color:var(--accent)]" : "text-[color:var(--muted-foreground)]"
          }`}
        >
          {range}
        </span>
      </div>
      {role.employmentType && (
        <p className="mt-0.5 text-xs text-[color:var(--muted-foreground)]">
          {t(`types.${role.employmentType}`)}
        </p>
      )}
      {role.hasDescription && (
        <p className="mt-2 text-sm text-[color:var(--muted-foreground)] leading-relaxed text-pretty">
          {t(`roles.${role.key}.description`)}
        </p>
      )}
    </li>
  );
}

function CompanyCard({ group, index }: { group: ExperienceGroup; index: number }) {
  const t = useTranslations("Experience");
  const locale = useLocale();
  const current = isCurrentGroup(group);

  const meta = [
    group.employmentType && t(`types.${group.employmentType}`),
    group.location && t(`locations.${group.location}`),
    group.workMode && t(`modes.${group.workMode}`),
  ].filter(Boolean);

  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.45, delay: (index % INITIAL_VISIBLE) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="relative"
    >
      {current && (
        <>
          <span className="skin-blood absolute w-3 h-3 rounded-full bg-[color:var(--accent)] opacity-60 animate-ping left-[-34px] top-[15px]" />
          <span className="skin-not-blood absolute w-3 h-3 rounded-full bg-[color:var(--accent)] opacity-60 animate-ping left-[-34px] top-3" />
        </>
      )}
      {/* Timeline marker per skin: dot (Classic), blood drop (Dexter), smiley (The Mentalist) */}
      <div
        className={`skin-default absolute w-3 h-3 rounded-full left-[-34px] top-3 ring-4 ring-[color:var(--background)] ${
          current ? "bg-[color:var(--accent)]" : "bg-[color:var(--color-grey)]"
        }`}
      />
      <BloodDrop muted={!current} className="skin-blood absolute left-[-35px] top-[9px] w-3.5 h-[19px]" />
      <SmileyMark
        muted={!current}
        className="skin-mentalist absolute left-[-37px] top-[9px] w-[18px] h-[18px] rounded-full bg-[color:var(--background)]"
      />
      <HexMark
        muted={!current}
        className="skin-chem absolute left-[-37px] top-[9px] w-[18px] h-[18px] bg-[color:var(--background)]"
      />
      <PortalMark
        muted={!current}
        className="skin-portal absolute left-[-37px] top-[9px] w-[18px] h-[18px] rounded-full bg-[color:var(--background)]"
      />
      <KyberMark
        muted={!current}
        className="skin-sith absolute left-[-37px] top-[9px] w-[18px] h-[18px] bg-[color:var(--background)]"
      />
      <WebMark
        muted={!current}
        className="skin-spider absolute left-[-37px] top-[9px] w-[18px] h-[18px] rounded-full bg-[color:var(--background)]"
      />

      <div className="card card-hover p-5 sm:p-6 md:p-7">
        <div className="flex items-start gap-4">
          <CompanyLogo group={group} />
          <div className="min-w-0">
            <h3 className="display text-xl md:text-[1.35rem] text-balance">{group.company}</h3>
            {meta.length > 0 && (
              <p className="mt-1 text-xs text-[color:var(--muted-foreground)]">
                {meta.join(" · ")}
              </p>
            )}
          </div>
        </div>

        <ul className="mt-5 ml-1 pl-5 sm:ml-5 sm:pl-6 border-l border-[color:var(--card-border)] space-y-5">
          {group.roles.map((role) => (
            <RoleItem key={role.key} role={role} locale={locale} />
          ))}
        </ul>
      </div>
    </motion.li>
  );
}

export default function WorkExperience({ className = "" }: { className?: string }) {
  const t = useTranslations("Experience");
  const [expanded, setExpanded] = useState(false);

  const hiddenCount = Math.max(experience.length - INITIAL_VISIBLE, 0);
  const visible = expanded ? experience : experience.slice(0, INITIAL_VISIBLE);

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
      <div className="mb-6 h-6">
        <SectionUnderline seed={51} />
      </div>

      <ol className="relative border-l border-[color:var(--card-border)] pl-8 space-y-10">
        <AnimatePresence initial={false}>
          {visible.map((group, index) => (
            <CompanyCard key={group.company} group={group} index={index} />
          ))}
        </AnimatePresence>
      </ol>

      {hiddenCount > 0 && (
        <div className="mt-8 pl-8">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="btn btn-ghost"
          >
            {expanded ? t("showLess") : t("showAll", { count: hiddenCount })}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              strokeWidth={2}
            />
          </button>
        </div>
      )}
    </section>
  );
}
