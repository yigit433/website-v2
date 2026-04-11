"use client";

import { motion } from "framer-motion";

function SkeletonCard({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="card p-6 flex flex-col justify-between gap-4 min-h-[160px]"
    >
      <div>
        <div className="h-5 w-2/5 rounded bg-[color:var(--card-border)] animate-pulse mb-3" />
        <div className="h-3 w-full rounded bg-[color:var(--card-border)] animate-pulse mb-2" />
        <div className="h-3 w-3/4 rounded bg-[color:var(--card-border)] animate-pulse" />
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-[color:var(--card-border)]">
        <div className="h-3 w-16 rounded bg-[color:var(--card-border)] animate-pulse" />
        <div className="h-3 w-12 rounded bg-[color:var(--card-border)] animate-pulse" />
      </div>
    </motion.div>
  );
}

export default function RepositorySkeleton() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <div className="mb-10">
        <div className="h-12 w-64 rounded bg-[color:var(--card-border)] animate-pulse" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} index={i} />
        ))}
      </div>
    </section>
  );
}
