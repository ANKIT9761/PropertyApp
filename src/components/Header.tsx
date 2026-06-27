import { Link } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();

  const links = [
    { href: "/", label: t("home") },
    { href: "/properties", label: t("properties") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
              <path d="M12 3L2 12h3v8h6v-5h2v5h6v-8h3L12 3z" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-green-900">Rawat Properties</p>
            <p className="text-xs text-green-700">
              {locale === "hi" ? "(पंजीकृत)" : "(Regd.)"}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-green-900 transition hover:text-orange-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <LanguageToggle />
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t border-green-50 px-4 py-2 md:hidden">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-900"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
