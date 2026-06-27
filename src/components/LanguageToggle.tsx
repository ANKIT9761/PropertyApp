"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(nextLocale: "en" | "hi") {
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div className="flex rounded-lg border border-green-200 p-0.5 text-xs font-semibold">
      <button
        type="button"
        onClick={() => switchLocale("en")}
        className={`rounded-md px-2.5 py-1 transition ${
          locale === "en"
            ? "bg-green-800 text-white"
            : "text-green-800 hover:bg-green-50"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchLocale("hi")}
        className={`rounded-md px-2.5 py-1 transition ${
          locale === "hi"
            ? "bg-green-800 text-white"
            : "text-green-800 hover:bg-green-50"
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}
