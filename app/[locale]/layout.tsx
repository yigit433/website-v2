import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navigation/Navbar";
import PageTransition from "@/components/PageTransition";
import CommandPaletteProvider from "@/components/CommandPalette/CommandPaletteProvider";
import Footer from "@/components/Footer";
import BloodSpatter from "@/components/Theme/BloodSpatter";
import ClickSplatter from "@/components/Theme/ClickSplatter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Handwritten marker used only for slide labels and evidence tags.
const caveat = Caveat({
  variable: "--font-caveat",
  weight: ["600", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        <div className="plastic-overlay" aria-hidden="true" />
        <BloodSpatter />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <ClickSplatter />
            <Navbar />
            <CommandPaletteProvider />
            <main className="pt-24 pb-8 min-h-dvh">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
