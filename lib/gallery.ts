import type { ImageRef } from "@/types/common";

/** The cover first, then the gallery; images with no file are left out. */
export function albumOf(cover: ImageRef, gallery?: ImageRef[] | null): ImageRef[] {
  return [cover, ...(gallery ?? [])].filter((image) => !!image.src);
}

/** The image to show in a card or grid: the medium size when the API provides it. */
export function cardImage(image: ImageRef): ImageRef {
  return image.medium ? { ...image, src: image.medium } : image;
}

export function thumbSrc(image: ImageRef): string | null {
  return image.thumb ?? image.medium ?? image.src;
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}
