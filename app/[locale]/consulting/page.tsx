import { getTranslations, setRequestLocale } from "next-intl/server";

import ConsultingView from "@/components/Consulting/ConsultingView";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("consulting.title"),
    description: t("consulting.description"),
    openGraph: {
      title: t("consulting.title"),
      description: t("consulting.description"),
      url: `https://yigit433.vercel.app/${locale}/consulting`,
      siteName: t("siteName"),
      locale,
      type: "website" as const,
    },
    twitter: {
      title: t("consulting.title"),
      description: t("consulting.description"),
      card: "summary_large_image" as const,
    },
  };
}

export default async function ConsultingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ConsultingView />;
}
