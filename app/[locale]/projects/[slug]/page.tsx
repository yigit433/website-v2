import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getProjectBySlug, getAllProjectSlugs } from "@/data/projects";
import ProjectDetailClient from "@/components/Projects/ProjectDetailClient";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllProjectSlugs().map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  const tMeta = await getTranslations({ locale, namespace: "Metadata" });
  const tProjects = await getTranslations({ locale, namespace: "Projects" });

  const title = `${project.title} – ${tMeta("projects.suffix")}`;
  const description = tProjects(`descriptions.${project.descriptionKey}`);
  const url = `https://yigit433.vercel.app/${locale}/projects/${slug}`;
  const image = `https://yigit433.vercel.app${project.image}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: tMeta("siteName"),
      locale,
      type: "article" as const,
      images: [
        {
          url: image,
          alt: project.title,
        },
      ],
    },
    twitter: {
      title,
      description,
      card: "summary_large_image" as const,
      images: [image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  setRequestLocale(locale);

  return <ProjectDetailClient project={project} />;
}
