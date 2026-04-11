"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Github, Linkedin, BookOpen, MessageCircle } from "lucide-react";
import Config from "@/yigit433.config";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Github,
  LinkedIn: Linkedin,
  Medium: BookOpen,
  Discord: MessageCircle,
};

export default function Footer() {
  const t = useTranslations("Footer");
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().includes("MAC"));
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--card-border)] py-10 mt-16">
      <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-5">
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

        <p className="text-xs text-[color:var(--muted-foreground)] flex items-center gap-1.5">
          <kbd className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-[color:var(--card-bg)] border border-[color:var(--card-border)] text-[10px] font-mono">
            {isMac ? "⌘K" : "Ctrl+K"}
          </kbd>
          <span>— {t("cmdkHint")}</span>
        </p>

        <p className="text-xs tabular text-[color:var(--muted-foreground)]">
          © {year} {Config.siteName}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
