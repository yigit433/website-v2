"use client";

import { useTranslations } from "next-intl";
import { motion } from 'framer-motion';

export default function AboutHeader() {
  const t = useTranslations("AboutMe");

  return (
    <motion.h2
      initial={{ opacity: 0, y: -10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="display text-4xl md:text-5xl mb-2 text-center text-balance"
    >
      {t("title")}
    </motion.h2>
  );
}
