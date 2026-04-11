"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  BookOpen,
  MessageCircle,
  MapPin,
} from "lucide-react";

import Config from "@/yigit433.config";
import { Link } from "@/i18n/navigation";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Github,
  LinkedIn: Linkedin,
  Medium: BookOpen,
  Discord: MessageCircle,
};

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
    { label: tNav("aboutMe"), to: "/about-me" },
    { label: tNav("contact"), to: "/contact" },
  ];

  return (
    <footer className="border-t border-[color:var(--card-border)] mt-24">
      <div className="max-w-5xl mx-auto px-6 py-14">
        {/* Top row: brand meta + quick nav */}
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 pb-10 border-b border-[color:var(--card-border)]">
          {/* Brand + meta */}
          <div className="flex flex-col gap-5 max-w-md">
            <div>
              <h3 className="display text-xl tracking-tight">
                {Config.siteName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
                {t("tagline")}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-[11px] font-medium tracking-wide text-[color:var(--muted-foreground)] border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent)] opacity-60 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
              </span>
              {t("availability")}
            </span>

            <p className="inline-flex items-center gap-1.5 text-xs text-[color:var(--muted-foreground)]">
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
              {t("location")}
            </p>
          </div>

          {/* Quick nav */}
          <nav aria-label={t("quickLinks")}>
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
        </div>

        {/* Bottom row: socials + copyright + kbd hint */}
        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center md:justify-between gap-5">
          <div className="flex items-center gap-1">
            {Config.personal.socialAccounts.map((account) => {
              const Icon = iconMap[account.name];
              if (!Icon) return null;

              return (
                <motion.a
                  key={account.name}
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={account.name}
                  className="w-9 h-9 flex items-center justify-center rounded-lg text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:bg-[color:var(--accent-soft)] transition-colors"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </motion.a>
              );
            })}
          </div>

          <p className="text-xs tabular text-[color:var(--muted-foreground)] order-3 md:order-2">
            © {year} {Config.siteName}. {t("rights")}
          </p>

          <p className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[color:var(--muted-foreground)] order-2 md:order-3">
            <kbd className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-[color:var(--card-bg)] border border-[color:var(--card-border)] text-[10px] font-mono">
              {isMac ? "⌘K" : "Ctrl+K"}
            </kbd>
            <span>— {t("cmdkHint")}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
