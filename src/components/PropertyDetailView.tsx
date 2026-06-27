"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { business } from "@/data/business";
import {
  Property,
  formatPrice,
  getPropertyTitle,
  getPropertyDescription,
} from "@/lib/properties";
import FadeIn from "@/components/motion/FadeIn";
import { useMounted } from "@/hooks/useMounted";

interface PropertyDetailViewProps {
  property: Property;
  locale: string;
}

export default function PropertyDetailView({
  property,
  locale,
}: PropertyDetailViewProps) {
  const t = useTranslations();
  const mounted = useMounted();
  const [activeImage, setActiveImage] = useState(0);
  const title = getPropertyTitle(property, locale);
  const description = getPropertyDescription(property, locale);
  const whatsappMessage = encodeURIComponent(
    `${t("whatsapp.message")} (${title})`
  );
  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${whatsappMessage}`;
  const price = formatPrice(property.price, property.listingType);

  const gallery = (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-green-50 shadow-xl">
        {mounted ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative h-full w-full"
            >
              <Image
                src={property.images[activeImage]}
                alt={title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <Image
            src={property.images[0]}
            alt={title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        )}
      </div>
      {property.images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {property.images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveImage(i)}
              className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                activeImage === i
                  ? "border-orange-500 shadow-md"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img} alt="" fill className="object-cover" sizes="112px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const details = (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-green-900 px-3 py-1 text-xs font-semibold text-white">
          {t(`listingType.${property.listingType}`)}
        </span>
        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
          {t(`propertyTypes.${property.propertyType}`)}
        </span>
      </div>
      <h1 className="text-3xl font-bold text-green-900 md:text-4xl">{title}</h1>
      <p className="mt-4 text-3xl font-bold text-orange-600">{price}</p>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          { label: t("properties.location"), value: property.location },
          { label: t("properties.area"), value: property.area },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-green-100 bg-green-50/50 p-4"
          >
            <dt className="text-xs font-semibold uppercase tracking-wide text-green-700">
              {item.label}
            </dt>
            <dd className="mt-1 font-medium text-green-900">{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 leading-relaxed text-green-800">{description}</p>

      <div className="mt-8 rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-orange-50 p-6 shadow-inner transition hover:shadow-md">
        <p className="font-semibold text-green-900">
          {t("properties.interested")}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-105 hover:shadow-lg"
          >
            {t("properties.whatsapp")}
          </a>
          <a
            href={`tel:+91${business.phones[0]}`}
            className="rounded-xl bg-green-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-105 hover:bg-green-800 hover:shadow-lg"
          >
            {t("properties.call")}
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <FadeIn direction="right">{gallery}</FadeIn>
        <FadeIn direction="left" delay={0.15}>
          {details}
        </FadeIn>
      </div>
    </div>
  );
}
