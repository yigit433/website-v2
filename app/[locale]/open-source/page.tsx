import { getTranslations, setRequestLocale } from "next-intl/server";

import { openSource } from "@/data/openSource";
import { fetchRepos } from "@/lib/github";
import OpenSourceView from "@/components/OpenSource/OpenSourceView";

// Refresh the GitHub data every 6 hours (keep in sync with GITHUB_REVALIDATE_SECONDS).
export const revalidate = 21600;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("openSource.title"),
    description: t("openSource.description"),
    openGraph: {
      title: t("openSource.title"),
      description: t("openSource.description"),
      url: `https://yigit433.vercel.app/${locale}/open-source`,
      siteName: t("siteName"),
      locale,
      type: "website" as const,
    },
    twitter: {
      title: t("openSource.title"),
      description: t("openSource.description"),
      card: "summary_large_image" as const,
    },
  };
}

export default async function OpenSourcePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const repos = await fetchRepos(openSource);
  return <OpenSourceView initialRepos={repos} />;
}
