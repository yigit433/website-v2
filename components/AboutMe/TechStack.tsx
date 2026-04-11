"use client";

import { useTranslations } from "next-intl";
import { motion } from 'framer-motion';
import Image from 'next/image';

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
    { name: "TensorFlow", icon: "/icons/tensorflow.svg", key: "tensorflow" },
    { name: "PyTorch", icon: "/icons/pytorch.svg", key: "pytorch" },
    { name: "Python", icon: "/icons/python.svg", key: "python" },
    { name: "Pandas", icon: "/icons/pandas.svg", key: "pandas" },
    { name: "Scikit-learn", icon: "/icons/scikit-learn.svg", key: "scikitlearn" },
    { name: "Jupyter", icon: "/icons/jupyter.svg", key: "jupyter" },
    { name: "OpenCV", icon: "/icons/opencv.svg", key: "opencv" },
    { name: "R", icon: "/icons/rlang.svg", key: "r" },
];

export default function TechStack() {
  const t = useTranslations("TechStack");
  const tAbout = useTranslations("AboutMe");

  return (
    <>
      <motion.h3
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.45 }}
        viewport={{ once: true }}
        className="display text-2xl md:text-3xl mb-8 text-center text-balance"
      >
        {tAbout("techStackTitle")}
      </motion.h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-16">
        {techStackItems.map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.035 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={{ y: -2 }}
            className="card card-hover flex flex-col items-center p-5 text-center"
          >
            <Image
              src={tech.icon}
              alt=""
              width={36}
              height={36}
              className="mb-2.5 w-9 h-9"
            />
            <h4 className="text-sm font-medium text-[color:var(--foreground)]">
              {tech.name}
            </h4>
            <p className="text-xs text-[color:var(--muted-foreground)] mt-1 text-pretty leading-snug">
              {t(tech.key)}
            </p>
          </motion.div>
        ))}
      </div>
    </>
  );
}
