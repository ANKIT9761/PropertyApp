import { getTranslations, getLocale } from "next-intl/server";
import { business } from "@/data/business";
import BrandLogo from "@/components/BrandLogo";

export default async function Footer() {
  const t = await getTranslations("footer");
  const locale = await getLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-green-900 text-green-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <BrandLogo locale={locale} variant="footer" className="group" />
          <p className="mt-3 text-sm text-green-100">{t("tagline")}</p>
          <p className="mt-2 text-sm text-green-200">{t("localSeo")}</p>
        </div>
        <div>
          <p className="font-semibold text-white">{business.owner}</p>
          <p className="mt-2 text-sm text-green-100">
            {business.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:+91${phone}`}
                className="block hover:text-orange-300"
              >
                +91 {phone}
              </a>
            ))}
            <a
              href={`mailto:${business.email}`}
              className="mt-2 block hover:text-orange-300"
            >
              {business.email}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-green-100">
            {business.address}
          </p>
        </div>
      </div>
      <div className="border-t border-green-800 px-4 py-4 text-center text-xs text-green-200">
        © <span suppressHydrationWarning>{year}</span> {business.name}. {t("rights")}
      </div>
    </footer>
  );
}
