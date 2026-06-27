import propertiesData from "@/data/properties.json";

export type PropertyType =
  | "PLOT"
  | "FLAT"
  | "SHOP"
  | "GODOWN"
  | "AGRICULTURAL"
  | "COMMERCIAL";

export type ListingType = "SALE" | "RENT";

export interface Property {
  id: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  propertyType: PropertyType;
  listingType: ListingType;
  price: number;
  area: string;
  location: string;
  images: string[];
  featured: boolean;
}

export const properties: Property[] = propertiesData as Property[];

export function getPropertyById(id: string): Property | undefined {
  return properties.find((property) => property.id === id);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((property) => property.featured);
}

export function getPropertyTitle(property: Property, locale: string): string {
  return locale === "hi" ? property.titleHi : property.titleEn;
}

export function getPropertyDescription(
  property: Property,
  locale: string
): string {
  return locale === "hi" ? property.descriptionHi : property.descriptionEn;
}

export function formatPrice(price: number, listingType: ListingType): string {
  if (listingType === "RENT") {
    return `₹${price.toLocaleString("en-IN")}/mo`;
  }
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  }
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} L`;
  }
  return `₹${price.toLocaleString("en-IN")}`;
}
