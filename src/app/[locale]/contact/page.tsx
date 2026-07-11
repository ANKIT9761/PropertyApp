import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactContent from "@/components/ContactContent";
import JsonLd from "@/components/JsonLd";
import { getPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale, "contact", getTranslations);
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <JsonLd />
      <ContactContent />
    </>
  );
}
