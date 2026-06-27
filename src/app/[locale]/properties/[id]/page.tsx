import { setRequestLocale } from "next-intl/server";
import PropertyDetailView from "@/components/PropertyDetailView";
import {
  properties,
  getPropertyById,
} from "@/lib/properties";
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

export default async function PropertyDetailPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const property = getPropertyById(id);
  if (!property) notFound();

  return <PropertyDetailView property={property} locale={locale} />;
}
