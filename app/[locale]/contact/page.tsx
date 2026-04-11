import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

import Config from "@/yigit433.config";
import ContactForm from "@/components/Contact/ContactForm";
import CopyEmail from "@/components/Contact/CopyEmail";
import ResumeLink from "@/components/Contact/ResumeLink";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("contact.title"),
    description: t("contact.description"),
    openGraph: {
      title: t("contact.title"),
      description: t("contact.description"),
      url: `https://yigit433.vercel.app/${locale}/contact`,
      siteName: t("siteName"),
      locale,
      type: "website" as const,
    },
    twitter: {
      title: t("contact.title"),
      description: t("contact.description"),
      card: "summary_large_image" as const,
    },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Contact");

  return (
    <section className="py-16 px-6 max-w-4xl mx-auto">
      <div className="flex flex-col gap-4 mb-10 max-w-2xl">
        <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-[11px] font-medium tracking-wide text-[color:var(--muted-foreground)] border border-[color:var(--card-border)] bg-[color:var(--card-bg)] backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent)] opacity-60 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
          </span>
          {t("availability")}
        </span>

        <h1 className="display text-4xl md:text-5xl text-balance">
          {t("title")}
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-[color:var(--muted-foreground)] text-pretty">
          {t("subtitle")}
        </p>
      </div>

      <div className="mb-10 flex flex-wrap items-center gap-3">
        <CopyEmail email={Config.personal.email} />
        <ResumeLink label={t("downloadResume")} variant="ghost" />
      </div>

      <ContactForm />

      <div className="mt-12 pt-8 border-t border-[color:var(--card-border)]">
        <p className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)] mb-4">
          {t("socialTitle")}
        </p>
        <ul className="flex flex-wrap gap-2">
          {Config.personal.socialAccounts
            .filter((a) => a.url !== "#")
            .map((account) => (
              <li key={account.name}>
                <a
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
                >
                  <Image
                    src={account.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  <span>{account.name}</span>
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
