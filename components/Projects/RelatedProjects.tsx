"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getRelatedProjects } from "@/data/projects";

interface RelatedProjectsProps {
  currentSlug: string;
}

export default function RelatedProjects({ currentSlug }: RelatedProjectsProps) {
  const t = useTranslations("Projects");
  const related = getRelatedProjects(currentSlug);

  if (related.length === 0) return null;

  return (
    <div>
      <h2 className="display text-xl md:text-2xl mb-6">{t("relatedProjects")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {related.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 110,
              damping: 16,
              delay: i * 0.08,
            }}
            whileHover={{ y: -3 }}
            className="card card-hover overflow-hidden p-0"
          >
            <Link href={`/projects/${project.slug}`} className="group block">
              <div className="overflow-hidden">
                <Image
                  src={project.image}
                  alt=""
                  width={640}
                  height={360}
                  className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <h3 className="display text-lg mb-2.5 group-hover:text-[color:var(--accent)] transition-colors">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-medium rounded border border-[color:var(--card-border)] text-[color:var(--muted-foreground)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
