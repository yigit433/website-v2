import { getTranslations, setRequestLocale } from "next-intl/server";

import ConsultingTeaser from "@/components/Home/ConsultingTeaser";
import EducationTimeline from "@/components/Home/EducationTimeline";
import FeaturedProjects from "@/components/Home/FeaturedProjects";
import Hero from "@/components/Home/Hero";
import WorkExperience from "@/components/Home/WorkExperience";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("home.title"),
    description: t("home.description"),
    openGraph: {
      title: t("home.title"),
      description: t("home.description"),
      url: `https://yigit433.vercel.app/${locale}`,
      siteName: t("siteName"),
      locale,
      type: "website" as const,
    },
    twitter: {
      title: t("home.title"),
      description: t("home.description"),
      card: "summary_large_image" as const,
    },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="mt-4 w-full flex flex-col items-center">
      <Hero />
      <FeaturedProjects />
      <ConsultingTeaser />
      <div className="w-full max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-x-12 gap-y-24 items-start">
        <WorkExperience />
        <EducationTimeline className="lg:sticky lg:top-28" />
      </div>
    </div>
  );
}
