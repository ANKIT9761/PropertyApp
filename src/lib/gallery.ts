import galleryData from "@/data/gallery.json";

export interface GalleryPhoto {
  id: string;
  src: string;
  titleEn: string;
  titleHi: string;
  altEn: string;
  altHi: string;
}

export const galleryPhotos: GalleryPhoto[] = galleryData as GalleryPhoto[];

export function getGalleryTitle(photo: GalleryPhoto, locale: string): string {
  return locale === "hi" ? photo.titleHi : photo.titleEn;
}

export function getGalleryAlt(photo: GalleryPhoto, locale: string): string {
  return locale === "hi" ? photo.altHi : photo.altEn;
}

export function getPreviewPhotos(count = 3): GalleryPhoto[] {
  return galleryPhotos.slice(0, count);
}
