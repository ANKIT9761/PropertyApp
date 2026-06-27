"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { business } from "@/data/business";
import FadeIn from "@/components/motion/FadeIn";

export default function CTABanner() {
  const t = useTranslations("cta");

  return (
    <section className="mx-4 mb-16 max-w-6xl md:mx-auto">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-900 via-green-800 to-green-900 px-8 py-14 text-center text-white shadow-2xl">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-orange-400/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold md:text-3xl">{t("title")}</h2>
            <p className="mx-auto mt-3 max-w-xl text-green-100">{t("subtitle")}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold shadow-lg transition hover:scale-105 hover:shadow-xl"
              >
                {t("whatsapp")}
              </a>
              <Link
                href="/contact"
                className="rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                {t("contact")}
              </Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
