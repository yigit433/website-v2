"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

type Tech = {
  name: string;
  icon: string;
  descriptionKey: string;
  /**
   * Monochrome logos (Framer Motion, Rust, Tauri, ...) are rendered via
   * CSS mask-image tinted with --foreground so they stay readable in
   * both light and dark modes. Colored brand logos render as <Image>.
   */
  monochrome?: boolean;
};

type Category = {
  key: "frontend" | "backend" | "dataScience" | "apps";
  items: Tech[];
};

const categories: Category[] = [
  {
    key: "frontend",
    items: [
      { name: "React", icon: "/icons/react.svg", descriptionKey: "react" },
      { name: "Next.js", icon: "/icons/nextjs.svg", descriptionKey: "nextjs" },
      { name: "TypeScript", icon: "/icons/typescript.svg", descriptionKey: "typescript" },
      { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg", descriptionKey: "tailwindcss" },
      { name: "Framer Motion", icon: "/icons/framer-motion.svg", descriptionKey: "framerMotion", monochrome: true },
    ],
  },
  {
    key: "backend",
    items: [
      { name: "GoLang", icon: "/icons/golang.svg", descriptionKey: "golang" },
      { name: "Rust", icon: "/icons/rust.svg", descriptionKey: "rust", monochrome: true },
      { name: "Bun", icon: "/icons/bun.svg", descriptionKey: "bun", monochrome: true },
      { name: "PostgreSQL", icon: "/icons/postgresql.svg", descriptionKey: "postgresql" },
      { name: "MongoDB", icon: "/icons/mongodb.svg", descriptionKey: "mongodb" },
      { name: "Supabase", icon: "/icons/supabase.svg", descriptionKey: "supabase" },
      { name: "Drizzle", icon: "/icons/drizzle.svg", descriptionKey: "drizzle" },
      { name: "Docker", icon: "/icons/docker.svg", descriptionKey: "docker" },
    ],
  },
  {
    key: "dataScience",
    items: [
      { name: "Python", icon: "/icons/python.svg", descriptionKey: "python" },
      { name: "Pandas", icon: "/icons/pandas.svg", descriptionKey: "pandas" },
      { name: "Polars", icon: "/icons/polars.svg", descriptionKey: "polars", monochrome: true },
      { name: "Matplotlib", icon: "/icons/matplotlib.svg", descriptionKey: "matplotlib" },
      { name: "Seaborn", icon: "/icons/seaborn.svg", descriptionKey: "seaborn", monochrome: true },
      { name: "TensorFlow", icon: "/icons/tensorflow.svg", descriptionKey: "tensorflow" },
      { name: "PyTorch", icon: "/icons/pytorch.svg", descriptionKey: "pytorch" },
      { name: "Scikit-learn", icon: "/icons/scikit-learn.svg", descriptionKey: "scikitlearn" },
      { name: "R", icon: "/icons/rlang.svg", descriptionKey: "r" },
    ],
  },
  {
    key: "apps",
    items: [
      { name: "Flutter", icon: "/icons/flutter.svg", descriptionKey: "flutter" },
      { name: "React Native", icon: "/icons/react-native.svg", descriptionKey: "reactNative" },
      { name: "Tauri", icon: "/icons/tauri.svg", descriptionKey: "tauri", monochrome: true },
    ],
  },
];

function TechIcon({ tech }: { tech: Tech }) {
  if (tech.monochrome) {
    return (
      <span
        role="img"
        aria-label={tech.name}
        className="inline-block w-[18px] h-[18px] flex-shrink-0"
        style={{
          backgroundColor: "var(--foreground)",
          WebkitMaskImage: `url(${tech.icon})`,
          maskImage: `url(${tech.icon})`,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
    );
  }
  return (
    <Image
      src={tech.icon}
      alt=""
      width={18}
      height={18}
      className="w-[18px] h-[18px] flex-shrink-0"
    />
  );
}

export default function TechStack() {
  const t = useTranslations("TechStack");
  const tAbout = useTranslations("AboutMe");

  return (
    <div className="mb-16">
      <motion.h3
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.45 }}
        viewport={{ once: true }}
        className="display text-2xl md:text-3xl mb-2 text-center text-balance"
      >
        {tAbout("techStackTitle")}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.45 }}
        viewport={{ once: true }}
        className="text-center text-[color:var(--muted-foreground)] text-sm md:text-base mb-10 text-pretty max-w-xl mx-auto"
      >
        {tAbout("techStackDescription")}
      </motion.p>

      <div className="flex flex-col gap-8">
        {categories.map((category, categoryIndex) => (
          <motion.div
            key={category.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: categoryIndex * 0.08 }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
                {tAbout(`techStackCategories.${category.key}`)}
              </span>
              <span className="flex-1 h-px bg-[color:var(--card-border)]" />
              <span className="text-[11px] tabular text-[color:var(--muted-foreground)]">
                {category.items.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.025 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -2 }}
                  className="group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[color:var(--card-border)] bg-[color:var(--card-bg)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
                  title={t(tech.descriptionKey)}
                >
                  <TechIcon tech={tech} />
                  <span className="text-sm font-medium text-[color:var(--foreground)]">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
