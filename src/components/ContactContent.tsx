"use client";

import { useTranslations } from "next-intl";
import { business } from "@/data/business";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";

export default function ContactContent() {
  const t = useTranslations("contact");
  const tWhatsapp = useTranslations("whatsapp");
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;
  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(tWhatsapp("message"))}`;

  const cards = [
    {
      title: t("address"),
      content: (
        <a
          href={business.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="leading-relaxed text-green-700 transition hover:text-orange-600"
        >
          {business.address}
        </a>
      ),
    },
    {
      title: t("phone"),
      content: (
        <div className="space-y-2">
          {business.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:+91${phone}`}
              className="block text-lg font-semibold text-orange-600 transition hover:translate-x-1 hover:text-orange-700"
            >
              +91 {phone}
            </a>
          ))}
        </div>
      ),
    },
    {
      title: t("email"),
      content: (
        <a
          href={`mailto:${business.email}`}
          className="text-lg font-semibold text-orange-600 transition hover:translate-x-1 hover:text-orange-700"
        >
          {business.email}
        </a>
      ),
    },
    {
      title: t("whatsapp"),
      content: (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-[#25D366] transition hover:underline"
        >
          +91 {business.phones[0]}
        </a>
      ),
    },
    {
      title: t("hours"),
      content: <p className="text-green-700">{t("hoursValue")}</p>,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <FadeIn className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-green-900">{t("title")}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-green-700">{t("subtitle")}</p>
      </FadeIn>

      <div className="grid gap-10 lg:grid-cols-2">
        <StaggerContainer className="space-y-4">
          {cards.map((card) => (
            <StaggerItem key={card.title}>
              <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <h2 className="font-semibold text-green-900">{card.title}</h2>
                <div className="mt-3">{card.content}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn direction="left" delay={0.2}>
          <h2 className="mb-4 font-semibold text-green-900">{t("mapTitle")}</h2>
          <div className="relative overflow-hidden rounded-2xl border border-green-100 shadow-xl transition hover:shadow-2xl">
            <iframe
              title="Rawat Properties location"
              src={mapSrc}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={business.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-10"
              aria-label={t("openMap")}
            />
          </div>
          <a
            href={business.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-orange-600 transition hover:text-orange-700"
          >
            {t("openMap")} →
          </a>
        </FadeIn>
      </div>
    </div>
  );
}
