import { getTranslations, setRequestLocale } from "next-intl/server";
import { business } from "@/data/business";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tWhatsapp = await getTranslations("whatsapp");
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;
  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(tWhatsapp("message"))}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-green-900">{t("title")}</h1>
        <p className="mt-2 text-green-700">{t("subtitle")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-green-900">{t("address")}</h2>
            <p className="mt-2 text-green-700">{business.address}</p>
          </div>
          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-green-900">{t("phone")}</h2>
            <div className="mt-2 space-y-1">
              {business.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:+91${phone}`}
                  className="block text-lg font-medium text-orange-600 hover:text-orange-700"
                >
                  +91 {phone}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-green-900">{t("whatsapp")}</h2>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-medium text-[#25D366] hover:underline"
            >
              +91 {business.phones[0]}
            </a>
          </div>
          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-green-900">{t("hours")}</h2>
            <p className="mt-2 text-green-700">{t("hoursValue")}</p>
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-green-900">{t("mapTitle")}</h2>
          <div className="overflow-hidden rounded-xl border border-green-100 shadow-sm">
            <iframe
              title="Rawat Properties location"
              src={mapSrc}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
