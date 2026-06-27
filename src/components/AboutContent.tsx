"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { business } from "@/data/business";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";

export default function AboutContent() {
  const t = useTranslations("about");
  const reasons = [t("why1"), t("why2"), t("why3"), t("why4")];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <FadeIn className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-green-900">{t("title")}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-green-700">{t("subtitle")}</p>
      </FadeIn>

      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <FadeIn direction="right">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/images/office.jpg"
              alt={business.name}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-950/50 to-transparent" />
          </div>
        </FadeIn>
        <FadeIn direction="left" delay={0.15}>
          <h2 className="text-2xl font-bold text-green-900">{t("ownerTitle")}</h2>
          <p className="mt-4 leading-relaxed text-green-800">{t("ownerDesc")}</p>
          <div className="mt-6 inline-block rounded-2xl bg-gradient-to-r from-orange-100 to-green-50 px-6 py-4">
            <p className="font-semibold text-orange-700">{business.owner}</p>
            <p className="text-sm text-green-700">{business.name}</p>
          </div>
        </FadeIn>
      </div>

      <div className="mt-20">
        <FadeIn className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-green-900">{t("whyTitle")}</h2>
        </FadeIn>
        <StaggerContainer className="grid gap-5 sm:grid-cols-2">
          {reasons.map((reason) => (
            <StaggerItem key={reason}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-green-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-sm font-bold text-white shadow-md">
                  ✓
                </span>
                <span className="text-green-800">{reason}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
