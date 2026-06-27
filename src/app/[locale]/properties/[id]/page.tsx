import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { business } from "@/data/business";
import {
  properties,
  getPropertyById,
  formatPrice,
  getPropertyTitle,
  getPropertyDescription,
} from "@/lib/properties";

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

  const t = await getTranslations();
  const title = getPropertyTitle(property, locale);
  const description = getPropertyDescription(property, locale);
  const whatsappMessage = encodeURIComponent(
    `${t("whatsapp.message")} (${title})`
  );
  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${whatsappMessage}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-orange-50">
          <Image
            src={property.images[0]}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-green-900 px-3 py-1 text-xs font-semibold text-white">
              {t(`listingType.${property.listingType}`)}
            </span>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
              {t(`propertyTypes.${property.propertyType}`)}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-green-900">{title}</h1>
          <p className="mt-4 text-2xl font-bold text-orange-600">
            {formatPrice(property.price, property.listingType)}
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex gap-2">
              <dt className="font-semibold text-green-800">
                {t("properties.location")}:
              </dt>
              <dd className="text-green-700">{property.location}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-green-800">
                {t("properties.area")}:
              </dt>
              <dd className="text-green-700">{property.area}</dd>
            </div>
          </dl>
          <p className="mt-6 leading-relaxed text-green-800">{description}</p>

          <div className="mt-8 rounded-xl border border-green-100 bg-green-50 p-6">
            <p className="font-semibold text-green-900">
              {t("properties.interested")}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                {t("properties.whatsapp")}
              </a>
              <a
                href={`tel:+91${business.phones[0]}`}
                className="rounded-lg bg-green-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                {t("properties.call")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
