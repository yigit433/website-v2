import { getTranslations, setRequestLocale } from "next-intl/server";

import AboutHeader from "@/components/AboutMe/AboutHeader";
import ProfileHeader from "@/components/AboutMe/ProfileHeader";
import CurrentRoles from "@/components/AboutMe/CurrentRoles";
import ResumeCard from "@/components/AboutMe/ResumeCard";
import BioAndSocial from "@/components/AboutMe/BioAndSocial";
import DetailList from "@/components/AboutMe/DetailList";
import TechStack from "@/components/AboutMe/TechStack";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("aboutMe.title"),
    description: t("aboutMe.description"),
    openGraph: {
      title: t("aboutMe.title"),
      description: t("aboutMe.ogDescription"),
      url: `https://yigit433.vercel.app/${locale}/about-me`,
      siteName: t("siteName"),
      locale,
      type: "profile" as const,
    },
    twitter: {
      title: t("aboutMe.title"),
      description: t("aboutMe.twitterDescription"),
      card: "summary_large_image" as const,
    },
  };
}

export default async function AboutMe({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <section className="py-12 md:py-16 px-6 max-w-6xl mx-auto flex flex-col gap-6">
      <ProfileHeader />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="card p-7 md:p-8">
            <AboutHeader />
            <BioAndSocial />
          </div>
          <CurrentRoles />
        </div>
        <div className="lg:sticky lg:top-28 flex flex-col gap-6">
          <DetailList />
          <ResumeCard />
        </div>
      </div>

      <TechStack />
    </section>
  );
}
