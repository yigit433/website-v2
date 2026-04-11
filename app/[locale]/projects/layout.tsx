import { getTranslations } from "next-intl/server";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("projects.title"),
    description: t("projects.description"),
    openGraph: {
      title: t("projects.title"),
      description: t("projects.description"),
      url: `https://yigit433.vercel.app/${locale}/projects`,
      siteName: t("siteName"),
      locale,
      type: "website" as const,
    },
    twitter: {
      title: t("projects.title"),
      description: t("projects.description"),
      card: "summary_large_image" as const,
    },
  };
}

export default function ProjectsLayout({ children }: Props) {
  return children;
}
