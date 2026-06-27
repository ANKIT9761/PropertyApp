"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useMounted } from "@/hooks/useMounted";
import {
  Property,
  formatPrice,
  getPropertyTitle,
} from "@/lib/properties";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

function PropertyCardContent({
  property,
  title,
  listingLabel,
  typeLabel,
  viewDetailsLabel,
}: {
  property: Property;
  title: string;
  listingLabel: string;
  typeLabel: string;
  viewDetailsLabel: string;
}) {
  return (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-orange-50">
        <Image
          src={property.images[0]}
          alt={title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-full bg-green-900/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {listingLabel}
        </span>
        <span className="absolute bottom-3 right-3 translate-y-4 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          {formatPrice(property.price, property.listingType)}
        </span>
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-green-900 transition group-hover:text-orange-600">
            {title}
          </h3>
          <span className="shrink-0 rounded-lg bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
            {typeLabel}
          </span>
        </div>
        <p className="text-sm text-green-700">{property.location}</p>
        <p className="mt-1 text-sm text-gray-500">{property.area}</p>
        <div className="mt-4 flex items-center justify-between border-t border-green-50 pt-4">
          <p className="text-xl font-bold text-orange-600">
            {formatPrice(property.price, property.listingType)}
          </p>
          <Link
            href={`/properties/${property.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-green-800 transition hover:gap-2 hover:text-orange-500"
          >
            {viewDetailsLabel}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </>
  );
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const mounted = useMounted();
  const title = getPropertyTitle(property, locale);

  const content = (
    <PropertyCardContent
      property={property}
      title={title}
      listingLabel={t(`listingType.${property.listingType}`)}
      typeLabel={t(`propertyTypes.${property.propertyType}`)}
      viewDetailsLabel={t("featured.viewDetails")}
    />
  );

  const className =
    "group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-md transition-shadow hover:shadow-2xl hover:shadow-green-100/80";

  if (!mounted) {
    return <article className={className}>{content}</article>;
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={className}
    >
      {content}
    </motion.article>
  );
}
