import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PropertyDetailView from "@/components/PropertyDetailView";
import {
  properties,
  getPropertyById,
  getPropertyTitle,
} from "@/lib/properties";
import { getPageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export function generateStaticParams() {
  return properties.flatMap((property) =>
    ["en", "hi"].map((locale) => ({
      locale,
      id: property.id,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const property = getPropertyById(id);
  if (!property) return {};

  return getPageMetadata(locale, "propertyDetail", getTranslations, {
    propertyTitle: getPropertyTitle(property, locale),
    propertyPath: `/properties/${id}`,
  });
}

export default async function PropertyDetailPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const property = getPropertyById(id);
  if (!property) notFound();

  return <PropertyDetailView property={property} locale={locale} />;
}
