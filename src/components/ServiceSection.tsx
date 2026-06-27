"use client";

import { useTranslations } from "next-intl";
import FadeIn, { StaggerContainer, StaggerItem } from "@/components/motion/FadeIn";

const icons = [
  (
    <svg key="sale" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (
    <svg key="purchase" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  (
    <svg key="rent" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (
    <svg key="commission" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 10c-4.41 0-8-1.79-8-4V6c0-2.21 3.59-4 8-4s8 1.79 8 4v8c0 2.21-3.59 4-8 4z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
];

export default function ServiceSection() {
  const t = useTranslations("services");

  const services = [
    { title: t("sale"), desc: t("saleDesc"), icon: icons[0] },
    { title: t("purchase"), desc: t("purchaseDesc"), icon: icons[1] },
    { title: t("rent"), desc: t("rentDesc"), icon: icons[2] },
    { title: t("commission"), desc: t("commissionDesc"), icon: icons[3] },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <FadeIn className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-green-900 md:text-4xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-green-700">{t("subtitle")}</p>
      </FadeIn>
      <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <StaggerItem key={service.title}>
            <div className="group card-shine relative h-full overflow-hidden rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50">
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 p-3 text-orange-600 transition group-hover:scale-110 group-hover:from-orange-500 group-hover:to-orange-400 group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="font-semibold text-green-900">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-green-700">
                {service.desc}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
