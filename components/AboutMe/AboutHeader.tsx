"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function AboutHeader() {
  const t = useTranslations("AboutMe");

  return (
    <motion.h2
      initial={{ opacity: 0, y: -6 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="display text-xl md:text-2xl text-balance"
    >
      {t("title")}
    </motion.h2>
  );
}
