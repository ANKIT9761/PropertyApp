import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HomeHero from "@/components/HomeHero";
import ServiceSection from "@/components/ServiceSection";
import PropertyTypesSection from "@/components/PropertyTypesSection";
import CTABanner from "@/components/CTABanner";
import PropertyCard from "@/components/PropertyCard";
import FadeIn from "@/components/motion/FadeIn";
import GalleryTeaser from "@/components/GalleryTeaser";
import JsonLd from "@/components/JsonLd";
import { getFeaturedProperties } from "@/lib/properties";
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
  const t = await getTranslations("featured");
  const featured = getFeaturedProperties();

  return (
    <>
      <JsonLd />
      <HomeHero />
      <ServiceSection />
      <PropertyTypesSection />
      <GalleryTeaser />
      <section className="mx-auto max-w-6xl px-4 py-20">
        <FadeIn className="mb-10 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-green-900">{t("title")}</h2>
          <Link
            href="/properties"
            className="text-sm font-semibold text-orange-600 transition hover:translate-x-1 hover:text-orange-700"
          >
            {t("viewAll")} →
          </Link>
        </FadeIn>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
            />
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
