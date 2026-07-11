export const siteConfig = {
  url: "https://rawatproperties.in",
  name: "Rawat Properties (Regd.)",
  shortName: "Rawat Properties",
  logo: "/logo.svg",
  locale: "en_IN",
  ogImage: "/og-image.jpg",
  geo: {
    latitude: 28.75,
    longitude: 77.2,
  },
  openingHours: ["Mo-Sa 10:00-19:00"],
} as const;

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}
