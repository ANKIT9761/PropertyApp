import { business } from "@/data/business";
import { siteConfig } from "@/lib/site";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    name: business.name,
    alternateName: "Rawat Properties Burari",
    description:
      "Registered real estate agency in Burari, Delhi offering sale, purchase and renting of plots, flats, shops, godowns and agricultural land.",
    url: siteConfig.url,
    telephone: `+91-${business.phones[0]}`,
    email: business.email,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "House No. 2, Gali No. 17, A-2 Block, West Sant Nagar, Near Hanuman Mandir",
      addressLocality: "Burari",
      addressRegion: "Delhi",
      postalCode: "110084",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: {
      "@type": "City",
      name: "Burari, Delhi",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    priceRange: "$$",
    founder: {
      "@type": "Person",
      name: business.owner,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
