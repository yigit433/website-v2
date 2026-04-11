"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ScreenshotGalleryProps {
  screenshots: string[];
  title: string;
  onOpenLightbox: (index: number) => void;
}

export default function ScreenshotGallery({
  screenshots,
  title,
  onOpenLightbox,
}: ScreenshotGalleryProps) {
  const t = useTranslations("Projects");
  const [activeIndex, setActiveIndex] = useState(0);

  if (screenshots.length === 0) return null;

  return (
    <div>
      <h2 className="sr-only">{t("screenshotGallery")}</h2>

      <div
        className="overflow-hidden rounded-2xl border border-[color:var(--card-border)] shadow-[var(--shadow-lg)] mb-3 cursor-pointer cursor-zoom-in"
        onClick={() => onOpenLightbox(activeIndex)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
          >
            <Image
              src={screenshots[activeIndex]}
              alt={`${title} - ${activeIndex + 1}`}
              width={1400}
              height={787}
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {screenshots.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {screenshots.map((src, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`flex-shrink-0 rounded-lg overflow-hidden border transition-colors ${
                i === activeIndex
                  ? "border-[color:var(--accent-ring)]"
                  : "border-[color:var(--card-border)] opacity-55 hover:opacity-100"
              }`}
              aria-label={`${title} ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${title} thumbnail ${i + 1}`}
                width={120}
                height={68}
                className="w-24 h-auto object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
