"use client";

import { useTranslations } from "next-intl";
import { motion } from 'framer-motion';

const detailKeys = [
  { labelKey: 'location', valueKey: 'locationValue' },
  { labelKey: 'education', valueKey: 'educationValue' },
  { labelKey: 'backendStack', valueKey: 'backendStackValue' },
  { labelKey: 'frontendStack', valueKey: 'frontendStackValue' },
  { labelKey: 'focusAreas', valueKey: 'focusAreasValue' },
];

export default function DetailList() {
  const t = useTranslations("AboutMe.details");

  return (
    <div className="flex flex-col gap-3">
      {detailKeys.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: index * 0.06 }}
          viewport={{ once: true }}
          className="card card-hover p-4 md:p-5"
        >
          <p className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
            {t(item.labelKey)}
          </p>
          <p className="mt-1 text-sm md:text-[15px] font-medium text-[color:var(--foreground)] text-pretty">
            {t(item.valueKey)}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
