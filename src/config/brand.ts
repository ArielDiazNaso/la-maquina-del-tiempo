/**
 * ============================================================
 *  BRAND CONFIGURATION — La Máquina del Tiempo
 *  Basado en la identidad real y reputación en Mar del Plata.
 * ============================================================
 */

export const BRAND = {
  /** Nombre comercial oficial */
  name: "La Máquina del Tiempo",

  /** Nombre corto */
  shortName: "LMdT",

  /** Subtítulo / Slogan de marquesina */
  tagline: "Relojería de Colección · Taller & Service · Compra de Oro · Antigüedades",

  /** Especialista & Titular */
  ownerName: "Gustavo",
  ownerTitle: "Ingeniero mecánico apasionado por la relojería & tasador",

  /** Frase / Lema célebre de Gustavo en sus respuestas */
  signatureMotto: "Buena vida. Atte.",

  /** Ubicación física real extraída de la fachada y reseñas */
  address: "Galería Luro, Local 8, Mar del Plata, Pcia. de Buenos Aires",
  city: "Mar del Plata",

  /** Horarios de atención */
  hours: {
    weekdays: "Lunes a Viernes: 10:00 a 13:30 / 16:30 a 19:30",
    saturday: "Sábados: 10:00 a 14:00",
    sunday: "Domingos: Cerrado",
  },

  /** WhatsApp de contacto real de Gustavo */
  whatsappNumber: "5492235997500", // +54 9 2235 99-7500
  whatsappDisplay: "+54 9 223 599-7500",

  /** Mensaje inicial sugerido */
  whatsappMessage:
    "Hola Gustavo, vi la página de La Máquina del Tiempo y quería hacerte una consulta.",

  /** Instagram */
  instagramHandle: "lamaquinadeltiempo_mdp",

  /** Enlace a Google Maps para llegar y ver reseñas */
  googleMapsUrl: "https://maps.google.com/?q=La+Maquina+del+Tiempo+Galeria+Luro+Mar+del+Plata",

  /** Métricas reales de reputación */
  stats: {
    rating: "4.9",
    totalReviews: "+120",
    experienceYears: "+15",
    motto: "El trabajo se hace en el momento y frente a tus ojos",
  },

  /** Subtítulo del Hero */
  heroSubtitle:
    "Taller de relojería artesanal, service en el acto frente a tus ojos, compra seria de oro y alhajas, y selección curada de relojes vintage, suizos y antigüedades.",

  /** Metadatos SEO */
  seo: {
    title: "La Máquina del Tiempo — Relojería, Taller & Compra de Oro | Mar del Plata",
    description:
      "Taller de relojería en Galería Luro, Mar del Plata. Cambio de pilas con testeo, reparaciones mecánicas y automáticas, mallas, compra de oro con balanza de precisión y venta de relojes suizos y vintage.",
    locale: "es_AR",
    themeColor: "#0E0D0B",
  },
} as const;

/** Enlace directo a WhatsApp */
export const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(BRAND.whatsappMessage)}`;

/** Enlace a Instagram */
export const instagramHref = `https://instagram.com/${BRAND.instagramHandle}`;
