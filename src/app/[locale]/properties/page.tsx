import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PropertyFilters from "@/components/PropertyFilters";
import FadeIn from "@/components/motion/FadeIn";
import { properties } from "@/lib/properties";
import { getPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, "properties", getTranslations);
}

export default async function PropertiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("properties");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <FadeIn className="mb-10">
        <h1 className="text-4xl font-bold text-green-900">{t("title")}</h1>
        <p className="mt-3 max-w-2xl text-green-700">{t("subtitle")}</p>
      </FadeIn>
      <PropertyFilters properties={properties} />
    </div>
  );
}
