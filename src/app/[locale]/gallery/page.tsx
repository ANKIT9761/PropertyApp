import { getTranslations, setRequestLocale } from "next-intl/server";
import ImageGallery from "@/components/ImageGallery";
import { galleryPhotos } from "@/lib/gallery";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-green-900">{t("title")}</h1>
        <p className="mt-3 max-w-2xl text-green-700">{t("subtitle")}</p>
      </div>
      <ImageGallery photos={galleryPhotos} />
    </div>
  );
}
