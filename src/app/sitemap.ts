import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const staticPaths = ["", "/gallery", "/about", "/contact"];
const locales = ["en", "hi"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: absoluteUrl(`/${locale}${path}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: path === "" ? 1 : path === "/gallery" ? 0.9 : 0.7,
      });
    }
  }

  return entries;
}
