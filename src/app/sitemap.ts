import type { MetadataRoute } from "next";
import { properties } from "@/lib/properties";
import { siteConfig, absoluteUrl } from "@/lib/site";

const staticPaths = ["", "/properties", "/gallery", "/about", "/contact"];
const locales = ["en", "hi"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      const url = absoluteUrl(`/${locale}${path}`);
      entries.push({
        url,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "weekly",
        priority: path === "" ? 1 : path === "/properties" ? 0.9 : 0.7,
      });
    }

    for (const property of properties) {
      entries.push({
        url: absoluteUrl(`/${locale}/properties/${property.id}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
