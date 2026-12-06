import type { StaticImageData } from "next/image";
import copperWaves from "@/assets/photos/copper-waves.webp";
import balayageWaves from "@/assets/photos/balayage-waves.webp";
import highlights from "@/assets/photos/highlights.webp";
import mensBlowdry from "@/assets/photos/mens-blowdry.webp";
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
    image: balayageWaves,
    alt: {
      en: "Two women seen from behind, with soft balayage waves in blonde and honey tones.",
      es: "Dos mujeres de espaldas, con ondas suaves de balayage en tonos rubios y miel.",
    },
    credit: "Yovanka Loria Salon",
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
  gallery4: {
    image: mensBlowdry,
    alt: { en: "A stylist blow-drying a man's short haircut.", es: "Un estilista secando un corte corto de caballero." },
    credit: "Delfina Pan",
  },
};

export const gallerySlots = (["gallery1", "gallery2", "gallery3", "gallery4"] as const).filter((s) => photos[s]);

/** Photographers, for the credits line in the footer. */
export const photoCredits = [...new Set(Object.values(photos).map((p) => p!.credit))];
