"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  PanInfo,
  useReducedMotion,
} from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import {
  GalleryPhoto,
  getGalleryTitle,
  getGalleryAlt,
} from "@/lib/gallery";

const AUTO_PLAY_MS = 4000;

interface ImageLightboxProps {
  photos: GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
}

export default function ImageLightbox({
  photos,
  initialIndex,
  onClose,
}: ImageLightboxProps) {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(initialIndex);
  const [slideEpoch, setSlideEpoch] = useState(0);
  const [timerKey, setTimerKey] = useState(0);

  const photo = photos[index];
  const title = getGalleryTitle(photo, locale);
  const alt = getGalleryAlt(photo, locale);
  const autoPlay = reduceMotion !== true && photos.length > 1;

  const resetTimer = useCallback(() => {
    setTimerKey((k) => k + 1);
  }, []);

  const advanceSlide = useCallback(() => {
    setIndex((i) => (i + 1) % photos.length);
    setSlideEpoch((e) => e + 1);
  }, [photos.length]);

  const goNext = useCallback(() => {
    advanceSlide();
    resetTimer();
  }, [advanceSlide, resetTimer]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + photos.length) % photos.length);
    setSlideEpoch((e) => e + 1);
    resetTimer();
  }, [photos.length, resetTimer]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, goNext, goPrev]);

  useEffect(() => {
    if (!autoPlay) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
      setSlideEpoch((e) => e + 1);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(id);
  }, [autoPlay, photos.length, timerKey]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x < -threshold) goNext();
    else if (info.offset.x > threshold) goPrev();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
        aria-label={t("close")}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
        </svg>
      </button>

      <p className="absolute left-4 top-4 z-10 rounded-full bg-white/10 px-3 py-1 text-sm text-white">
        {t("photoOf", { current: index + 1, total: photos.length })}
      </p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        className="absolute left-2 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:left-4"
        aria-label={t("previous")}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        className="absolute right-2 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:right-4"
        aria-label={t("next")}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        className="flex max-h-[85vh] w-full max-w-4xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={photo.id}
            className="relative aspect-[4/3] w-full max-h-[70vh] touch-pan-y"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
          >
            <Image
              src={photo.src}
              alt={alt}
              fill
              className="object-contain"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </motion.div>
        </AnimatePresence>

        <p className="mt-4 text-center text-sm text-white/90 md:text-base">
          {title}
        </p>

        {autoPlay && (
          <div className="mt-3 h-1 w-48 overflow-hidden rounded-full bg-white/20">
            <div
              key={`${photo.id}-${slideEpoch}`}
              className="slideshow-progress h-full rounded-full bg-orange-400"
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
