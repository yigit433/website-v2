"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

const techStackItems = [
  { name: "Framer Motion", icon: "/icons/framer-motion.svg", key: "framerMotion" },
  { name: "React", icon: "/icons/react.svg", key: "react" },
  { name: "Next.js", icon: "/icons/nextjs.svg", key: "nextjs" },
  { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg", key: "tailwindcss" },
  { name: "TypeScript", icon: "/icons/typescript.svg", key: "typescript" },
  { name: "GoLang", icon: "/icons/golang.svg", key: "golang" },
  { name: "Flutter", icon: "/icons/flutter.svg", key: "flutter" },
  { name: "Supabase", icon: "/icons/supabase.svg", key: "supabase" },
  { name: "Docker", icon: "/icons/docker.svg", key: "docker" },
  { name: "Drizzle", icon: "/icons/drizzle.svg", key: "drizzle" },
  { name: "MongoDB", icon: "/icons/mongodb.svg", key: "mongodb" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg", key: "postgresql" },
];

export const TechStackHorizontal = () => {
  const tHome = useTranslations("Home");
  const tTech = useTranslations("TechStack");

  return (
    <motion.section
      className="flex flex-col items-center gap-3 mt-24 px-6 max-w-6xl w-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="display text-2xl md:text-3xl text-balance">
        {tHome("techStackTitle")}
      </h2>
      <p className="text-[color:var(--muted-foreground)] text-sm md:text-base text-center max-w-lg text-pretty">
        {tHome("techStackDescription")}
      </p>
      <div className="relative w-full mt-6">
        <div
          className="
            grid
            place-items-center
            max-[360px]:grid-cols-1
            max-[550px]:grid-cols-2
            max-[940px]:grid-cols-3
            md:grid-cols-4
            xl:grid-cols-6
            gap-3"
        >
          {techStackItems.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              whileHover={{ y: -3 }}
              className="card card-hover relative group flex flex-col items-center justify-center text-center w-[130px] h-[130px] p-4"
            >
              {tech.name === "Framer Motion" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 256 256"
                  className="mb-2 w-10 h-10"
                  style={{ color: "var(--foreground)" }}
                  aria-label={tech.name}
                  role="img"
                >
                  <path
                    d="M 81.646 62.156 L 174.354 62.156 L 174.354 108.51 L 128 108.51 Z M 81.646 108.51 L 128 108.51 L 174.354 154.864 L 81.646 154.864 Z M 81.646 154.864 L 128 154.864 L 128 201.218 Z"
                    fill="currentColor"
                  />
                </svg>
              ) : (
                <Image
                  src={tech.icon}
                  alt={tech.name}
                  width={40}
                  height={40}
                  className="mb-2 w-10 h-10"
                />
              )}
              <p className="text-xs font-medium text-[color:var(--foreground)]">
                {tech.name}
              </p>

              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 w-44 px-3 py-2 text-[11px] leading-snug text-center rounded-lg bg-[color:var(--foreground)] text-[color:var(--background)] border border-[color:var(--card-border)] shadow-[var(--shadow-md)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                {tTech(tech.key)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
