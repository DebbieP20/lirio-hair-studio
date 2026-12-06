// Everything about Lirio Hair Studio, in English and Spanish. Lirio is an imaginary
// business: a concept website by LOGICYN Digital Solutions. The address and phone are
// samples (555-01xx numbers are reserved for fiction), there are no made-up reviews or
// stylists, and the booking form is a demo that sends nothing.

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const salon = {
  name: "Lirio Hair Studio",
  phone: "(555) 010-0145",
  phoneHref: "tel:+15550100145",
  smsHref: "sms:+15550100145",
  address: { line1: "200 Sample Avenue, Suite 2", line2: "Your Town, USA" },
  logicynUrl: { en: "https://logicyn-website.vercel.app/our-work", es: "https://logicyn-website.vercel.app/es/nuestro-trabajo" },
};

/** Services that can be booked, with how long they take (minutes) and a starting price. */
export const serviceIds = ["cut", "mens-cut", "kids-cut", "color", "balayage", "gloss", "blowout", "event", "treatment"] as const;
export type ServiceId = (typeof serviceIds)[number];

const details: Record<ServiceId, { minutes: number; price: number; from?: boolean }> = {
  cut: { minutes: 60, price: 55, from: true },
  "mens-cut": { minutes: 30, price: 35 },
  "kids-cut": { minutes: 30, price: 25 },
  color: { minutes: 120, price: 95, from: true },
  balayage: { minutes: 180, price: 160, from: true },
  gloss: { minutes: 45, price: 45 },
  blowout: { minutes: 45, price: 40 },
  event: { minutes: 75, price: 75, from: true },
  treatment: { minutes: 30, price: 30 },
};
export const serviceDetails = details;

/** Appointment times offered by the demo booking form. */
export const timeSlots = ["09:00", "10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];

const text = {
  en: {
    meta: {
      title: "Lirio Hair Studio · Cuts, color & care",
      description: "A calm, welcoming hair studio for cuts, color and styling. A concept website by LOGICYN Digital Solutions.",
    },
    nav: { main: "Main", services: "Services", about: "About", visit: "Visit", book: "Book now", language: "Language", skip: "Skip to content" },
    hero: {
      title: "Hair that feels like you.",
      subtitle: "Cuts, color and care in a calm, welcoming studio.",
      book: "Book an appointment",
      services: "See services",
    },
    about: {
      eyebrow: "Our approach",
      title: "Every visit starts with listening",
      text: "At Lirio, we take time to understand your hair, your routine and the look you want. Then we create a style that's easy to love every day.",
      points: [
        { title: "Consultation first", text: "We talk before we cut, so there are no surprises." },
        { title: "Gentle, quality products", text: "Kind to your hair and to your scalp." },
        { title: "A relaxed studio", text: "Calm music, good coffee and time for you." },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Services & prices",
      note: "“From” prices depend on hair length and thickness. We'll confirm the price at your consultation.",
      from: "from",
      groups: [
        { title: "Cuts", items: ["cut", "mens-cut", "kids-cut"] },
        { title: "Color", items: ["color", "balayage", "gloss"] },
        { title: "Styling & care", items: ["blowout", "event", "treatment"] },
      ] as { title: string; items: ServiceId[] }[],
      names: {
        cut: "Cut & style",
        "mens-cut": "Men's cut",
        "kids-cut": "Kids' cut (under 12)",
        color: "Full color",
        balayage: "Balayage",
        gloss: "Gloss & toner",
        blowout: "Blowout",
        event: "Event styling & updos",
        treatment: "Deep conditioning treatment",
      } as Record<ServiceId, string>,
      minutes: "min",
    },
    gallery: { eyebrow: "Gallery", title: "From the studio" },
    booking: {
      eyebrow: "Book",
      title: "Book an appointment",
      demo: "Demo: this is a concept website, so no appointment is booked and nothing is sent.",
      service: "Service",
      choose: "Choose a service",
      day: "Day",
      time: "Time",
      chooseTime: "Choose a time",
      submit: "Book appointment",
      closed: "We're closed on Mondays. Please choose another day.",
      errors: { service: "Please choose a service.", day: "Please choose a day.", time: "Please choose a time." },
      doneTitle: "This is where your booking would be confirmed",
      doneText: "On a real salon website, you'd now get a confirmation by email or text. In this demo, nothing was booked or sent.",
      summary: "You chose",
      again: "Try again",
      orCall: "Prefer to talk? Call or text us.",
    },
    visit: {
      eyebrow: "Visit us",
      title: "Find the studio",
      hoursTitle: "Hours",
      hours: [
        { days: "Monday", time: "Closed" },
        { days: "Tuesday – Friday", time: "9:00 AM – 7:00 PM" },
        { days: "Saturday", time: "9:00 AM – 5:00 PM" },
        { days: "Sunday", time: "10:00 AM – 3:00 PM" },
      ],
      addressTitle: "Address",
      phoneTitle: "Call or text",
      call: "Call",
      text: "Text us",
    },
    concept: {
      badge: "Concept website",
      text: "This is a concept website designed and built by LOGICYN Digital Solutions to show what a salon website can look like. Lirio Hair Studio is not a real business; the address, phone number and prices are examples, and the booking form is a demo.",
      link: "See more work by LOGICYN",
      photos: "Photos",
    },
  },
  es: {
    meta: {
      title: "Lirio Hair Studio · Cortes, color y cuidado",
      description: "Un estudio de peinado tranquilo y acogedor para cortes, color y peinados. Sitio web conceptual de LOGICYN Digital Solutions.",
    },
    nav: { main: "Principal", services: "Servicios", about: "Nosotros", visit: "Visítanos", book: "Reservar", language: "Idioma", skip: "Ir al contenido" },
    hero: {
      title: "Un cabello que se siente como tú.",
      subtitle: "Cortes, color y cuidado en un estudio tranquilo y acogedor.",
      book: "Reserva tu cita",
      services: "Ver servicios",
    },
    about: {
      eyebrow: "Nuestra forma de trabajar",
      title: "Cada visita empieza escuchándote",
      text: "En Lirio nos tomamos el tiempo de conocer tu cabello, tu rutina y el look que quieres. Luego creamos un estilo fácil de amar todos los días.",
      points: [
        { title: "Primero, la consulta", text: "Hablamos antes de cortar, para que no haya sorpresas." },
        { title: "Productos suaves y de calidad", text: "Cuidan tu cabello y tu cuero cabelludo." },
        { title: "Un estudio relajado", text: "Música tranquila, buen café y tiempo para ti." },
      ],
    },
    services: {
      eyebrow: "Servicios",
      title: "Servicios y precios",
      note: "Los precios “desde” dependen del largo y el grosor del cabello. Te confirmamos el precio en tu consulta.",
      from: "desde",
      groups: [
        { title: "Cortes", items: ["cut", "mens-cut", "kids-cut"] },
        { title: "Color", items: ["color", "balayage", "gloss"] },
        { title: "Peinado y cuidado", items: ["blowout", "event", "treatment"] },
      ] as { title: string; items: ServiceId[] }[],
      names: {
        cut: "Corte y peinado",
        "mens-cut": "Corte de caballero",
        "kids-cut": "Corte infantil (menores de 12)",
        color: "Color completo",
        balayage: "Balayage",
        gloss: "Brillo y matiz",
        blowout: "Secado y peinado",
        event: "Peinados para eventos",
        treatment: "Tratamiento de hidratación profunda",
      } as Record<ServiceId, string>,
      minutes: "min",
    },
    gallery: { eyebrow: "Galería", title: "Desde el estudio" },
    booking: {
      eyebrow: "Reservar",
      title: "Reserva tu cita",
      demo: "Demo: este es un sitio web conceptual, así que no se reserva ninguna cita ni se envía nada.",
      service: "Servicio",
      choose: "Elige un servicio",
      day: "Día",
      time: "Hora",
      chooseTime: "Elige una hora",
      submit: "Reservar cita",
      closed: "Los lunes estamos cerrados. Por favor, elige otro día.",
      errors: { service: "Por favor, elige un servicio.", day: "Por favor, elige un día.", time: "Por favor, elige una hora." },
      doneTitle: "Aquí se confirmaría tu reserva",
      doneText: "En el sitio de un salón real, ahora recibirías una confirmación por correo o mensaje. En esta demo no se reservó ni se envió nada.",
      summary: "Elegiste",
      again: "Probar de nuevo",
      orCall: "¿Prefieres hablar? Llámanos o escríbenos.",
    },
    visit: {
      eyebrow: "Visítanos",
      title: "Encuentra el estudio",
      hoursTitle: "Horario",
      hours: [
        { days: "Lunes", time: "Cerrado" },
        { days: "Martes a viernes", time: "9:00 a. m. – 7:00 p. m." },
        { days: "Sábado", time: "9:00 a. m. – 5:00 p. m." },
        { days: "Domingo", time: "10:00 a. m. – 3:00 p. m." },
      ],
      addressTitle: "Dirección",
      phoneTitle: "Llama o escribe",
      call: "Llamar",
      text: "Enviar mensaje",
    },
    concept: {
      badge: "Sitio web conceptual",
      text: "Este es un sitio web conceptual diseñado y desarrollado por LOGICYN Digital Solutions para mostrar cómo puede verse el sitio de un salón. Lirio Hair Studio no es un negocio real; la dirección, el teléfono y los precios son de ejemplo, y el formulario de reservas es una demo.",
      link: "Ver más trabajos de LOGICYN",
      photos: "Fotos",
    },
  },
};

export type SalonText = (typeof text)["en"];
export const getText = (locale: Locale): SalonText => text[locale];

export const formatPrice = (n: number) => `$${n}`;
