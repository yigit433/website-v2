"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

import BloodDrip from "@/components/Theme/BloodDrip";
import BloodSlide from "@/components/Theme/BloodSlide";
import PaintedSmiley from "@/components/Theme/PaintedSmiley";
import ElementTile from "@/components/Theme/ElementTile";
import Portal from "@/components/Theme/Portal";
import Saber from "@/components/Theme/Saber";
import SpiderWeb from "@/components/Theme/SpiderWeb";
import HangingSpider from "@/components/Theme/HangingSpider";

export default function NotFoundPage() {
  const t = useTranslations("NotFound");

  return (
    <main className="min-h-dvh flex flex-col justify-center items-center text-center px-6 gap-5">
      <motion.h1
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="display text-7xl md:text-8xl text-accent-gradient"
      >
        {t("title")}
      </motion.h1>
      <BloodDrip count={6} seed={71} maxLength={48} className="skin-blood -mt-4 h-14 w-56" />
      <BloodSlide label="№ 404" seed={72} rotate={-4} className="skin-blood w-56 md:w-64" />
      <PaintedSmiley seed={73} className="skin-mentalist w-36 md:w-44 -rotate-6" />
      <ElementTile symbol="Nf" number={404} name="Notfoundium" size={104} rotate={-4} className="skin-chem" />
      <div className="skin-portal relative w-40 md:w-48">
        <Portal seed={404} className="w-full" />
        <span aria-hidden="true" className="dimension-tag hand absolute -bottom-1 -right-6 rotate-6">
          C-404
        </span>
      </div>
      {/* Star Wars: a damaged blade that keeps sputtering out. */}
      <div className="skin-sith flex flex-col items-center gap-4">
        <Saber flicker className="h-4 w-60 md:w-72 -rotate-6" />
        <span aria-hidden="true" className="sith-tag">TK-404</span>
      </div>
      {/* Spider-Man: a torn web, its spider dangling from what's left. */}
      <div className="skin-spider relative w-44 md:w-52">
        <SpiderWeb torn seed={404} spokes={12} rings={6} strokeWidth={1.2} className="spider-web w-full opacity-80" />
        <HangingSpider length={52} className="absolute left-1/2 top-1/2 -translate-x-1/2" />
        <span aria-hidden="true" className="comic-tag absolute -bottom-1 -right-8 rotate-6">#404</span>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="text-base md:text-lg text-[color:var(--muted-foreground)] max-w-md text-balance"
      >
        {t("message")}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <Link href="/" className="btn btn-primary">
          {t("returnHome")}
        </Link>
      </motion.div>
    </main>
  );
}
