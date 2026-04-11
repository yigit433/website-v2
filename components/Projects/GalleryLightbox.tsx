"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface GalleryLightboxProps {
  screenshots: string[];
  initialIndex: number;
  title: string;
  onClose: () => void;
}

export default function GalleryLightbox({
  screenshots,
  initialIndex,
  title,
  onClose,
}: GalleryLightboxProps) {
  const t = useTranslations("Projects");
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  }, [screenshots.length]);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  }, [screenshots.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, goToPrev, goToNext]);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[rgba(14,20,32,0.88)] backdrop-blur-md flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-white hover:bg-white/10 transition-colors z-10"
        aria-label={t("closeGallery")}
      >
        <X className="w-5 h-5" strokeWidth={1.75} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          goToPrev();
        }}
        className="absolute left-5 w-10 h-10 flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-white hover:bg-white/10 transition-colors z-10"
        aria-label={t("previousImage")}
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
      </button>

      <div
        className="max-w-4xl w-full px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          >
            <Image
              src={screenshots[currentIndex]}
              alt={`${title} - ${currentIndex + 1}`}
              width={1200}
              height={675}
              className="rounded-xl shadow-xl w-full h-auto"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          goToNext();
        }}
        className="absolute right-5 w-10 h-10 flex items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-white hover:bg-white/10 transition-colors z-10"
        aria-label={t("nextImage")}
      >
        <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
      </button>

      <div className="absolute bottom-6 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-white/80 text-xs font-medium tabular">
        {t("imageCounter", {
          current: currentIndex + 1,
          total: screenshots.length,
        })}
      </div>
    </motion.div>
  );
}
