"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";

import Config from "@/yigit433.config";
import { Link } from "@/i18n/navigation";
import HeroImage from "@/components/Home/HeroImage";
import ResumeLink from "@/components/Contact/ResumeLink";

export default function ProfileHeader() {
  const t = useTranslations("AboutMe");
  const tHome = useTranslations("Home");
  const tFooter = useTranslations("Footer");
  const tEdu = useTranslations("Education");
  const tContact = useTranslations("Contact");

  const linkedin = Config.personal.socialAccounts.find((a) => a.name === "LinkedIn");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="card relative overflow-hidden p-6 md:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full bg-[color:var(--accent)] opacity-[0.12] blur-3xl"
      />

      <div className="relative flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
        <HeroImage className="h-28 w-28 md:h-36 md:w-36" sizes="144px" />

        <div className="flex-1 min-w-0">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide text-[color:var(--muted-foreground)] border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent)] opacity-60 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
            </span>
            {tHome("availability")}
          </span>

          <h1 className="display mt-3 text-3xl md:text-5xl text-balance">
            {Config.personal.fullName}
          </h1>
          <p className="mt-2 text-base md:text-lg font-medium text-[color:var(--accent)]">
            {t("headline")}
          </p>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[color:var(--muted-foreground)]">
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" strokeWidth={1.75} />
              {tFooter("location")}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" strokeWidth={1.75} />
              {tEdu("items.university.school")}
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap md:flex-col gap-3 md:self-center">
          <Link href="/contact" className="btn btn-primary">
            <Mail className="w-4 h-4" strokeWidth={1.75} />
            {tHome("getInTouch")}
          </Link>
          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.75} />
              LinkedIn
            </a>
          )}
          <ResumeLink label={tContact("downloadResume")} variant="ghost" />
        </div>
      </div>
    </motion.div>
  );
}
