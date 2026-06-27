import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PropertyCard from "@/components/PropertyCard";
import { getFeaturedProperties } from "@/lib/properties";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const featured = getFeaturedProperties();
  const propertyTypes = [
    "PLOT",
    "FLAT",
    "SHOP",
    "GODOWN",
    "AGRICULTURAL",
    "COMMERCIAL",
  ] as const;

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange-300">
              {t("hero.subtitle")}
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              {t("hero.title")}
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/properties"
                className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                {t("hero.cta")}
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                {t("hero.contact")}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
            <Image
              src="/images/office.jpg"
              alt="Rawat Properties office"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-green-900 md:text-3xl">
            {t("services.title")}
          </h2>
          <p className="mt-2 text-green-700">{t("services.subtitle")}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: t("services.sale"), desc: t("services.saleDesc") },
            { title: t("services.purchase"), desc: t("services.purchaseDesc") },
            { title: t("services.rent"), desc: t("services.rentDesc") },
            {
              title: t("services.commission"),
              desc: t("services.commissionDesc"),
            },
          ].map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-green-100 bg-white p-6 shadow-sm"
            >
              <h3 className="font-semibold text-green-900">{service.title}</h3>
              <p className="mt-2 text-sm text-green-700">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-orange-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-green-900">
            {t("propertyTypes.title")}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {propertyTypes.map((type) => (
              <span
                key={type}
                className="rounded-full bg-white px-5 py-2 text-sm font-medium text-green-800 shadow-sm"
              >
                {t(`propertyTypes.${type}`)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-green-900">
            {t("featured.title")}
          </h2>
          <Link
            href="/properties"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            {t("featured.viewAll")} →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </>
  );
}
