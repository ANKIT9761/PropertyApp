import type { Metadata } from "next";
import { siteConfig, absoluteUrl } from "./site";

type PageKey =
  | "home"
  | "properties"
  | "gallery"
  | "about"
  | "contact"
  | "propertyDetail";

type BuildMetadataOptions = {
  locale: string;
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  keywords = [],
  ogTitle,
}: BuildMetadataOptions): Metadata {
  const canonical = absoluteUrl(`/${locale}${path === "/" ? "" : path}`);
  const otherLocale = locale === "en" ? "hi" : "en";
  const pathSuffix = path === "/" ? "" : path;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    robots: { index: true, follow: true },
    alternates: {
      canonical,
      languages: {
        en: absoluteUrl(`/en${pathSuffix}`),
        hi: absoluteUrl(`/hi${pathSuffix}`),
        "x-default": absoluteUrl(`/en${pathSuffix}`),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: locale === "hi" ? ["en_IN"] : ["hi_IN"],
      url: canonical,
      siteName: siteConfig.name,
      title: ogTitle ?? title,
      description,
      images: [
        {
          url: absoluteUrl(siteConfig.ogImage),
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
    other: {
      "geo.region": "IN-DL",
      "geo.placename": "Burari, Delhi",
    },
  };
}

type Translator = (
  key: string,
  values?: Record<string, string | number | Date>
) => string;

export async function getPageMetadata(
  locale: string,
  page: PageKey,
  getTranslations: (opts: {
    locale: string;
    namespace: string;
  }) => Promise<Translator>,
  extra?: { propertyTitle?: string; propertyPath?: string }
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });

  const paths: Record<PageKey, string> = {
    home: "/",
    properties: "/properties",
    gallery: "/gallery",
    about: "/about",
    contact: "/contact",
    propertyDetail: extra?.propertyPath ?? "/properties",
  };

  if (page === "propertyDetail" && extra?.propertyTitle) {
    const title = t("propertyDetail.title", { name: extra.propertyTitle });
    const description = t("propertyDetail.description", {
      name: extra.propertyTitle,
    });
    return buildPageMetadata({
      locale,
      path: extra.propertyPath ?? "/properties",
      title,
      description,
      keywords: t("propertyDetail.keywords").split(",").map((k) => k.trim()),
    });
  }

  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const keywordsRaw = t(`${page}.keywords`);
  const keywords = keywordsRaw ? keywordsRaw.split(",").map((k) => k.trim()) : [];

  return buildPageMetadata({
    locale,
    path: paths[page],
    title,
    description,
    keywords,
  });
}
