import type { StaticImageData } from "next/image";
import copperWaves from "@/assets/photos/copper-waves.webp";
import curling from "@/assets/photos/curling.webp";
import highlights from "@/assets/photos/highlights.webp";
import salonPhoto from "@/assets/photos/salon.webp";
import tools from "@/assets/photos/tools.webp";

// The studio's photos, free to use from Unsplash (Unsplash License). No shop names or
// logos may appear in them: Lirio is imaginary. Photos showing a real salon's sign or big
// product logos were left out. A spot without a photo shows a soft placeholder; gallery
// spots without one are left out.
export type PhotoSlot = "hero" | "about" | "gallery1" | "gallery2" | "gallery3" | "gallery4";

export const photos: Partial<Record<PhotoSlot, { image: StaticImageData; alt: { en: string; es: string }; credit: string }>> = {
  hero: {
    image: salonPhoto,
    alt: {
      en: "A bright, airy salon where a stylist blow-dries a client's hair.",
      es: "Un salón luminoso donde una estilista seca el cabello de una clienta.",
    },
    credit: "Daniel",
  },
  about: {
    image: curling,
    alt: { en: "A stylist creating soft curls with a curling iron.", es: "Una estilista haciendo ondas suaves con una tenaza." },
    credit: "Giorgio Trovato",
  },
  gallery1: {
    image: highlights,
    alt: { en: "Long hair with soft blonde highlights, seen from behind.", es: "Cabello largo con mechas rubias suaves, visto de espaldas." },
    credit: "Jessie Dee Dabrowski",
  },
  gallery2: {
    image: copperWaves,
    alt: { en: "Shoulder-length copper hair styled in loose waves.", es: "Cabello cobrizo a los hombros peinado con ondas sueltas." },
    credit: "Ramon Benitez",
  },
  gallery3: {
    image: tools,
    alt: { en: "Hands holding up brushes, scissors and a color brush.", es: "Manos sosteniendo cepillos, tijeras y una brocha de tinte." },
    credit: "Adam Winger",
  },
};

export const gallerySlots = (["gallery1", "gallery2", "gallery3", "gallery4"] as const).filter((s) => photos[s]);

/** Photographers, for the credits line in the footer. */
export const photoCredits = [...new Set(Object.values(photos).map((p) => p!.credit))];
