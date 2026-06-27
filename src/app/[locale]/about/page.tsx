import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { business } from "@/data/business";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const reasons = [t("why1"), t("why2"), t("why3"), t("why4")];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-green-900">{t("title")}</h1>
        <p className="mt-2 text-green-700">{t("subtitle")}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
          <Image
            src="/images/office.jpg"
            alt={business.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-xl font-bold text-green-900">{t("ownerTitle")}</h2>
          <p className="mt-4 leading-relaxed text-green-800">{t("ownerDesc")}</p>
          <p className="mt-4 font-semibold text-orange-600">{business.owner}</p>
          <p className="text-sm text-green-700">{business.name}</p>
        </div>
      </div>

      <div className="mt-16 rounded-2xl bg-green-50 p-8">
        <h2 className="mb-6 text-xl font-bold text-green-900">{t("whyTitle")}</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-3 rounded-lg bg-white p-4 shadow-sm"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                ✓
              </span>
              <span className="text-green-800">{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
