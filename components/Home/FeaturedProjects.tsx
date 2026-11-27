"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { getFeaturedProjects } from "@/data/projects";
import BloodDrip from "@/components/Theme/BloodDrip";
import BrushStroke from "@/components/Theme/BrushStroke";
import HazardStripe from "@/components/Theme/HazardStripe";
import PortalWave from "@/components/Theme/PortalWave";

export default function FeaturedProjects() {
  const tHome = useTranslations("Home");
  const tProjects = useTranslations("Projects");
  const featured = getFeaturedProjects(3);

  if (featured.length === 0) return null;

  return (
    <motion.section
      className="w-full max-w-6xl mx-auto px-6 mt-24"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="display text-3xl md:text-4xl text-balance">
            {tHome("featuredProjectsTitle")}
          </h2>
          <BloodDrip count={4} seed={31} maxLength={26} className="skin-blood h-7 w-28 -mt-1" />
          <BrushStroke seed={32} className="skin-mentalist h-3 w-28" />
          <HazardStripe className="skin-chem h-2 w-28" />
          <PortalWave className="skin-portal h-3 w-28" />
          <p className="text-[color:var(--muted-foreground)] text-sm md:text-base text-pretty">
            {tHome("featuredProjectsDescription")}
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors group"
        >
          {tHome("seeAllProjects")}
          <ArrowRight
            className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
            strokeWidth={2}
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 110,
              damping: 16,
              delay: i * 0.08,
            }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={{ y: -3 }}
            className="card card-hover overflow-hidden p-0"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group block h-full"
            >
              <div className="relative overflow-hidden aspect-[16/9]">
                <span aria-hidden="true" className="skin-blood evidence-tag hand absolute right-3 top-3 z-10 rotate-3">
                  № {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="skin-mentalist case-tag hand absolute right-3 top-0 z-10">
                  № {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="skin-chem lab-tag hand absolute right-3 top-3 z-10 -rotate-2">
                  № {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="skin-portal dimension-tag hand absolute right-3 top-3 z-10 rotate-2">
                  C-{String(i + 1).padStart(2, "0")}
                </span>
                <Image
                  src={project.image}
                  alt=""
                  width={720}
                  height={405}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 flex flex-col gap-3">
                <h3 className="display text-lg group-hover:text-[color:var(--accent)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed text-pretty line-clamp-2">
                  {tProjects(`descriptions.${project.descriptionKey}`)}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-medium rounded border border-[color:var(--card-border)] text-[color:var(--muted-foreground)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-0.5 text-[11px] font-medium rounded text-[color:var(--muted-foreground)]">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
