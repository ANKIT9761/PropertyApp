"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";

/** Syncs document.documentElement.lang with the active locale. */
export default function HtmlLangSync() {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
