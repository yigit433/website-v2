"use client";

import { motion } from 'framer-motion';

export default function NameBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: -4 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true }}
      className="flex justify-center mb-6 mt-3"
    >
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide text-[color:var(--muted-foreground)] border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)]" />
        Yiğit Efe Avcı
      </div>
    </motion.div>
  );
}