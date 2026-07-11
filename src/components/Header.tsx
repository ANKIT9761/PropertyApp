"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useMounted } from "@/hooks/useMounted";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const mounted = useMounted();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t("home") },
    { href: "/properties", label: t("properties") },
    { href: "/gallery", label: t("gallery") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ] as const;

  const headerClass = `sticky top-0 z-50 transition-all duration-300 ${
    scrolled
      ? "border-b border-green-100 bg-white/90 shadow-lg shadow-green-900/5 backdrop-blur-md"
      : "border-b border-transparent bg-white/80 backdrop-blur-sm"
  }`;

  const inner = (
    <>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-md shadow-orange-200 transition group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
              <path d="M12 3L2 12h3v8h6v-5h2v5h6v-8h3L12 3z" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-green-900 transition group-hover:text-orange-600">
              Rawat Properties
            </p>
            <p className="text-xs text-green-700">
              {locale === "hi" ? "(पंजीकृत)" : "(Regd.)"}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "text-orange-600"
                    : "text-green-900 hover:text-orange-500"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-orange-500" />
                )}
              </Link>
            );
          })}
        </nav>

        <LanguageToggle />
      </div>

      <nav className="flex gap-2 overflow-x-auto border-t border-green-50 px-4 py-2 md:hidden">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap rounded-full bg-green-50 px-4 py-1.5 text-xs font-medium text-green-900 transition hover:bg-orange-100 hover:text-orange-700"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </>
  );

  if (!mounted) {
    return <header className={headerClass}>{inner}</header>;
  }

  return (
    <motion.header
      className={headerClass}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {inner}
    </motion.header>
  );
}
