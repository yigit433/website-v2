import { getTranslations, setRequestLocale } from "next-intl/server";

import EducationTimeline from "@/components/Home/EducationTimeline";
import FeaturedProjects from "@/components/Home/FeaturedProjects";
import Hero from "@/components/Home/Hero";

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
      <EducationTimeline />
    </div>
  );
}
