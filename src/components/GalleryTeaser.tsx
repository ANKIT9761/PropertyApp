"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  galleryPhotos,
  getGalleryTitle,
  getGalleryAlt,
  getPreviewPhotos,
} from "@/lib/gallery";
import ImageLightbox from "./ImageLightbox";
import { useMounted } from "@/hooks/useMounted";

export default function GalleryTeaser() {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const mounted = useMounted();
  const photos = getPreviewPhotos(3);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-orange-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-green-900">{t("title")}</h2>
            <p className="mt-2 text-green-700">{t("subtitle")}</p>
          </div>
          <Link
            href="/gallery"
            className="shrink-0 text-sm font-semibold text-orange-600 transition hover:translate-x-1 hover:text-orange-700"
          >
            {t("viewAll")} →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-green-100 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              aria-label={getGalleryTitle(photo, locale)}
            >
              <Image
                src={photo.src}
                alt={getGalleryAlt(photo, locale)}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </button>
          ))}
        </div>
      </div>

      {mounted &&
        lightboxIndex !== null &&
        createPortal(
          <ImageLightbox
            photos={galleryPhotos}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />,
          document.body
        )}
    </section>
  );
}
