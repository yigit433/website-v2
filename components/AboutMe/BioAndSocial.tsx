"use client";

import type { ComponentType } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, BookOpen, Github, Link2, Linkedin, MessageCircle } from "lucide-react";

import Config from "@/yigit433.config";

// Monochrome icons follow the text colour, so they stay visible in dark mode.
const iconMap: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Github,
  LinkedIn: Linkedin,
  Medium: BookOpen,
  Discord: MessageCircle,
};

export default function BioAndSocial() {
  const t = useTranslations("AboutMe");
  // Accounts without a real link (e.g. Discord with "#") are skipped.
  const socials = Config.personal.socialAccounts.filter((a) => a.url !== "#");

  return (
    <div>
      <p className="mt-4 text-base md:text-lg leading-relaxed text-pretty text-[color:var(--foreground)]/95">
        {t("bio")}
      </p>
      <p className="mt-4 text-base md:text-lg leading-relaxed text-pretty text-[color:var(--muted-foreground)]">
        {t("bio2")}
      </p>

      <div className="mt-7 pt-6 border-t border-[color:var(--card-border)]">
        <p className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
          {t("connect")}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {socials.map((account) => {
            const Icon = iconMap[account.name] ?? Link2;
            return (
              <li key={account.name}>
                <a
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg text-sm font-medium px-3.5 py-2 border border-[color:var(--card-border)] bg-[color:var(--background-elevated)] text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                  <span>{account.name}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[color:var(--muted-foreground)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
