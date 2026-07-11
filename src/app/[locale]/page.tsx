import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import HomeHero from "@/components/HomeHero";
import ServiceSection from "@/components/ServiceSection";
import PropertyTypesSection from "@/components/PropertyTypesSection";
import CTABanner from "@/components/CTABanner";
import GalleryTeaser from "@/components/GalleryTeaser";
import JsonLd from "@/components/JsonLd";
import { getPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, "home", getTranslations);
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd />
      <HomeHero />
      <ServiceSection />
      <PropertyTypesSection />
      <GalleryTeaser />
      <CTABanner />
    </>
  );
}
