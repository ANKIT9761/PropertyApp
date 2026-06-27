import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  Property,
  formatPrice,
  getPropertyTitle,
} from "@/lib/properties";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const title = getPropertyTitle(property, locale);

  return (
    <article className="overflow-hidden rounded-xl border border-green-100 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[16/10] bg-orange-50">
        <Image
          src={property.images[0]}
          alt={title}
          fill
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-green-900 px-3 py-1 text-xs font-semibold text-white">
          {t(`listingType.${property.listingType}`)}
        </span>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-green-900">{title}</h3>
          <span className="shrink-0 rounded bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
            {t(`propertyTypes.${property.propertyType}`)}
          </span>
        </div>
        <p className="text-sm text-green-700">{property.location}</p>
        <p className="mt-1 text-sm text-gray-500">{property.area}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-bold text-orange-600">
            {formatPrice(property.price, property.listingType)}
          </p>
          <Link
            href={`/properties/${property.id}`}
            className="text-sm font-medium text-green-800 hover:text-orange-500"
          >
            {t("featured.viewDetails")} →
          </Link>
        </div>
      </div>
    </article>
  );
}
