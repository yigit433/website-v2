import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://yigit433.vercel.app"),
  title: {
    default: "Yiğit Efe Avcı — Full-stack Developer",
    template: "%s",
  },
  description:
    "Portfolio of Yiğit Efe Avcı — a full-stack developer building web products with Next.js, Go, and Python.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
