import { getTranslations, setRequestLocale } from "next-intl/server";
import PropertyFilters from "@/components/PropertyFilters";
import { properties } from "@/lib/properties";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PropertiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("properties");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-green-900">{t("title")}</h1>
        <p className="mt-2 text-green-700">{t("subtitle")}</p>
      </div>
      <PropertyFilters properties={properties} />
    </div>
  );
}
