"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Property, PropertyType, ListingType } from "@/lib/properties";
import PropertyCard from "./PropertyCard";

interface PropertyFiltersProps {
  properties: Property[];
}

const propertyTypes: PropertyType[] = [
  "PLOT",
  "FLAT",
  "SHOP",
  "GODOWN",
  "AGRICULTURAL",
  "COMMERCIAL",
];

const listingTypes: ListingType[] = ["SALE", "RENT"];

export default function PropertyFilters({ properties }: PropertyFiltersProps) {
  const t = useTranslations("properties");
  const tTypes = useTranslations("propertyTypes");
  const tListing = useTranslations("listingType");
  const [typeFilter, setTypeFilter] = useState<PropertyType | "ALL">("ALL");
  const [listingFilter, setListingFilter] = useState<ListingType | "ALL">(
    "ALL"
  );

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const typeMatch =
        typeFilter === "ALL" || property.propertyType === typeFilter;
      const listingMatch =
        listingFilter === "ALL" || property.listingType === listingFilter;
      return typeMatch && listingMatch;
    });
  }, [properties, typeFilter, listingFilter]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-4 rounded-xl border border-green-100 bg-green-50/50 p-4">
        <div>
          <label
            htmlFor="type-filter"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-green-800"
          >
            {t("filterType")}
          </label>
          <select
            id="type-filter"
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value as PropertyType | "ALL")
            }
            className="rounded-lg border border-green-200 bg-white px-3 py-2 text-sm text-green-900"
          >
            <option value="ALL">{t("all")}</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {tTypes(type)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="listing-filter"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-green-800"
          >
            {t("filterListing")}
          </label>
          <select
            id="listing-filter"
            value={listingFilter}
            onChange={(e) =>
              setListingFilter(e.target.value as ListingType | "ALL")
            }
            className="rounded-lg border border-green-200 bg-white px-3 py-2 text-sm text-green-900"
          >
            <option value="ALL">{t("all")}</option>
            {listingTypes.map((type) => (
              <option key={type} value={type}>
                {tListing(type)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-green-200 bg-white p-10 text-center text-green-700">
          {t("noResults")}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
