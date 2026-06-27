"use client";

import { useTranslations } from "next-intl";
import FadeIn from "@/components/motion/FadeIn";

const propertyTypes = [
  "PLOT",
  "FLAT",
  "SHOP",
  "GODOWN",
  "AGRICULTURAL",
  "COMMERCIAL",
] as const;

export default function PropertyTypesSection() {
  const t = useTranslations("propertyTypes");
  const labels = propertyTypes.map((type) => t(type));
  const doubled = [...labels, ...labels];

  return (
    <section className="overflow-hidden bg-gradient-to-br from-orange-50 via-white to-green-50 py-20">
      <FadeIn className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-3xl font-bold text-green-900">{t("title")}</h2>
      </FadeIn>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-orange-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-green-50 to-transparent" />
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {doubled.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="whitespace-nowrap rounded-full border border-green-200 bg-white px-6 py-3 text-sm font-medium text-green-800 shadow-md transition hover:scale-105 hover:border-orange-300 hover:text-orange-700 hover:shadow-lg"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <FadeIn className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3 px-4">
        {propertyTypes.map((type) => (
          <span
            key={type}
            className="rounded-xl bg-green-900 px-4 py-2 text-sm font-medium text-white shadow-md transition hover:bg-orange-500 hover:shadow-orange-200"
          >
            {t(type)}
          </span>
        ))}
      </FadeIn>
    </section>
  );
}
