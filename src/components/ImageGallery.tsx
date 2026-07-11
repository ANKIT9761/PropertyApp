"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import {
  GalleryPhoto,
  getGalleryTitle,
  getGalleryAlt,
} from "@/lib/gallery";
import ImageLightbox from "./ImageLightbox";
import { useMounted } from "@/hooks/useMounted";

interface ImageGalleryProps {
  photos: GalleryPhoto[];
}

export default function ImageGallery({ photos }: ImageGalleryProps) {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const mounted = useMounted();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => {
          const title = getGalleryTitle(photo, locale);
          const alt = getGalleryAlt(photo, locale);

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-green-100 bg-green-50 shadow-md transition hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
              aria-label={`${t("viewPhoto")}: ${title}`}
            >
              <Image
                src={photo.src}
                alt={alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-green-900 shadow-lg">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>
              <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-left text-sm font-medium text-white">
                {title}
              </p>
            </button>
          );
        })}
      </div>

      {mounted &&
        lightboxIndex !== null &&
        createPortal(
          <ImageLightbox
            photos={photos}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />,
          document.body
        )}
    </>
  );
}
