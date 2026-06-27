"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Property, PropertyType, ListingType } from "@/lib/properties";
import PropertyCard from "./PropertyCard";
import FadeIn from "@/components/motion/FadeIn";
import { useMounted } from "@/hooks/useMounted";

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
  const mounted = useMounted();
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

  const grid = (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((property, index) => (
        <PropertyCard key={property.id} property={property} index={index} />
      ))}
    </div>
  );

  return (
    <div>
      <FadeIn>
        <div className="mb-8 flex flex-wrap gap-4 rounded-2xl border border-green-100 bg-gradient-to-r from-green-50 to-orange-50 p-5 shadow-sm">
          <div>
            <label
              htmlFor="type-filter"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-green-800"
            >
              {t("filterType")}
            </label>
            <select
              id="type-filter"
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as PropertyType | "ALL")
              }
              className="rounded-xl border border-green-200 bg-white px-4 py-2.5 text-sm text-green-900 shadow-sm transition focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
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
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-green-800"
            >
              {t("filterListing")}
            </label>
            <select
              id="listing-filter"
              value={listingFilter}
              onChange={(e) =>
                setListingFilter(e.target.value as ListingType | "ALL")
              }
              className="rounded-xl border border-green-200 bg-white px-4 py-2.5 text-sm text-green-900 shadow-sm transition focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
            >
              <option value="ALL">{t("all")}</option>
              {listingTypes.map((type) => (
                <option key={type} value={type}>
                  {tListing(type)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-green-800 shadow-sm">
              {filtered.length}{" "}
              {filtered.length === 1 ? t("countOne") : t("countMany")}
            </span>
          </div>
        </div>
      </FadeIn>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-green-200 bg-white p-12 text-center text-green-700">
          {t("noResults")}
        </p>
      ) : mounted ? (
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${typeFilter}-${listingFilter}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {grid}
          </motion.div>
        </AnimatePresence>
      ) : (
        grid
      )}
    </div>
  );
}
