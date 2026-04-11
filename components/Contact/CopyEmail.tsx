"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Mail } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const t = useTranslations("Contact");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — no-op; user can still read the email
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors group"
      aria-label={copied ? t("copied") : t("copyEmail")}
    >
      <Mail
        className="w-4 h-4 text-[color:var(--accent)] flex-shrink-0"
        strokeWidth={1.75}
      />
      <span className="text-sm font-medium tabular text-[color:var(--foreground)]">
        {email}
      </span>
      <span className="w-4 h-4 flex-shrink-0 relative">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 flex items-center justify-center text-[color:var(--accent)]"
            >
              <Check className="w-4 h-4" strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 flex items-center justify-center text-[color:var(--muted-foreground)] group-hover:text-[color:var(--foreground)] transition-colors"
            >
              <Copy className="w-4 h-4" strokeWidth={1.75} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
