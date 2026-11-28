"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, MapPin } from "lucide-react";

import Config from "@/yigit433.config";
import { Link } from "@/i18n/navigation";
import BloodDrip from "@/components/Theme/BloodDrip";
import TeaCup from "@/components/Theme/TeaCup";
import Flask from "@/components/Theme/Flask";
import HazardStripe from "@/components/Theme/HazardStripe";
import Saucer from "@/components/Theme/Saucer";
import { SaberHilt } from "@/components/Theme/Saber";
import SpiderWeb from "@/components/Theme/SpiderWeb";
import HangingSpider from "@/components/Theme/HangingSpider";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Navigation");
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(
      typeof navigator !== "undefined" &&
        /Mac|iPhone|iPad|iPod/.test(navigator.platform)
    );
  }, []);

  const year = new Date().getFullYear();

  const quickLinks = [
    { label: tNav("home"), to: "/" },
    { label: tNav("projects"), to: "/projects" },
    { label: tNav("openSource"), to: "/open-source" },
    { label: tNav("consulting"), to: "/consulting" },
    { label: tNav("aboutMe"), to: "/about-me" },
    { label: tNav("contact"), to: "/contact" },
  ];

  // Accounts without a real link (e.g. Discord with "#") are skipped.
  const socials = Config.personal.socialAccounts.filter((a) => a.url !== "#");

  return (
    <footer className="relative mt-24 overflow-hidden">
      {/* Top edge: a hairline, or a band of blood dripping down the page (Dexter) */}
      <div className="skin-not-blood absolute inset-x-0 top-0 border-t border-[color:var(--card-border)]" />
      <BloodDrip count={16} seed={61} maxLength={70} className="skin-blood absolute inset-x-0 top-0 h-20" />
      <HazardStripe className="skin-chem absolute inset-x-0 top-0 h-2 rounded-none" />
      <div aria-hidden="true" className="skin-portal portal-beam absolute inset-x-0 top-0 h-[2px]" />
      <div aria-hidden="true" className="skin-sith saber-line absolute inset-x-0 top-0 h-[2px]" />
      {/* Spider-Man: a web in the top corner, a spider hanging off the edge */}
      <SpiderWeb
        seed={62}
        from={90}
        to={180}
        spokes={6}
        rings={6}
        cx={200}
        cy={0}
        r={198}
        className="skin-spider spider-web pointer-events-none absolute right-0 top-0 w-44 md:w-56 opacity-30"
      />
      <HangingSpider length={44} className="skin-spider pointer-events-none absolute right-[5%] top-0 hidden lg:block" />
      <div className="footer-body max-w-5xl mx-auto px-6 pt-14 pb-10 grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-10">
        {/* Brand + tagline */}
        <div className="col-span-2 md:col-span-6 flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <p className="display text-2xl md:text-3xl leading-snug max-w-md text-balance">
              {t("tagline")}
            </p>
            <TeaCup className="skin-mentalist w-16 shrink-0 -mt-4 hidden sm:block" />
            <Flask className="skin-chem w-12 shrink-0 -mt-3 hidden sm:block" />
            <Saucer className="skin-portal w-20 shrink-0 -mt-2 hidden sm:block" />
            <SaberHilt className="skin-sith w-20 h-auto shrink-0 mt-2 -rotate-[24deg] hidden sm:block" />
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide text-[color:var(--muted-foreground)] border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent)] opacity-60 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
              </span>
              {t("availability")}
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs text-[color:var(--muted-foreground)]">
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
              {t("location")}
            </span>
          </div>
        </div>

        {/* Quick nav */}
        <nav aria-label={t("quickLinks")} className="md:col-span-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)] mb-4">
            {t("quickLinks")}
          </p>
          <ul className="flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  href={link.to}
                  className="text-sm text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Socials */}
        <div className="md:col-span-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)] mb-4">
            {t("socialLinks")}
          </p>
          <ul className="flex flex-col gap-2.5">
            {socials.map((account) => (
              <li key={account.name}>
                <a
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors"
                >
                  {account.name}
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar: copyright + kbd hint */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[color:var(--card-border)] py-6">
          <p className="text-xs tabular text-[color:var(--muted-foreground)]">
            © {year} {Config.siteName}. {t("rights")}
          </p>
          <p className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[color:var(--muted-foreground)]">
            <kbd className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-[color:var(--card-bg)] border border-[color:var(--card-border)] text-[10px] font-mono">
              {isMac ? "⌘K" : "Ctrl+K"}
            </kbd>
            <span>— {t("cmdkHint")}</span>
          </p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="max-w-5xl mx-auto px-6 select-none" aria-hidden="true">
        <p className="footer-wordmark display text-[clamp(4rem,20vw,13.5rem)] leading-[0.72] tracking-[-0.06em] translate-y-[0.12em] whitespace-nowrap">
          {Config.siteName}
        </p>
      </div>
    </footer>
  );
}
