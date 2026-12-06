import type { StaticImageData } from "next/image";

// The studio's photos, free to use from Unsplash (Unsplash License). No shop names or
// logos may appear in them: Lirio is imaginary. A spot without a photo shows a soft
// placeholder; gallery spots without one are left out.
export type PhotoSlot = "hero" | "about" | "gallery1" | "gallery2" | "gallery3" | "gallery4";

export const photos: Partial<Record<PhotoSlot, { image: StaticImageData; alt: { en: string; es: string }; credit: string }>> = {};

export const gallerySlots = (["gallery1", "gallery2", "gallery3", "gallery4"] as const).filter((s) => photos[s]);

/** Photographers, for the credits line in the footer. */
export const photoCredits = [...new Set(Object.values(photos).map((p) => p!.credit))];
