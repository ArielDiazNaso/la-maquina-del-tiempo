/**
 * ============================================================
 *  MEDIA ASSETS — La Máquina del Tiempo
 *
 *  Image registry for showcase and individual collection pieces.
 * ============================================================
 */

export type ShopPhoto = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type PieceImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

// ─── STOREFRONT & ATMOSPHERE ──────────────────────────────────────────────────
export const shopPhotos: ShopPhoto[] = [
  {
    src: "/images/storefront-exterior.jpg",
    alt: "Fachada de La Máquina del Tiempo — vitrina con relojes y antigüedades",
    caption: "Nuestra vidriera en el centro",
    width: 471,
    height: 628,
  },
  {
    src: "/images/watch-display-case.jpg",
    alt: "Vitrina interior con relojes de lujo y vintage organizados en filas",
    caption: "Colección en vitrina iluminada",
    width: 471,
    height: 571,
  },
  {
    src: "/images/gold-chain-scale.jpg",
    alt: "Cadena de oro en balanza de precisión digital — 16.3 gramos",
    caption: "Balanza de precisión — cada pieza pesada y verificada",
    width: 500,
    height: 375,
  },
];

// ─── FEATURED PIECES — WATCHES ───────────────────────────────────────────────
export const watchImages: Record<string, PieceImage | null> = {
  rolex: {
    src: "/images/pieces/rolex.jpg",
    alt: "Rolex Oyster Perpetual / Submariner Vintage",
    width: 800,
    height: 600,
  },
  patek: {
    src: "/images/pieces/patek.jpg",
    alt: "Patek Philippe de alta relojería",
    width: 800,
    height: 600,
  },
  vacheron: {
    src: "/images/pieces/vacheron.jpg",
    alt: "Vacheron Constantin clásico",
    width: 800,
    height: 600,
  },
  audemars: {
    src: "/images/pieces/audemars.jpg",
    alt: "Audemars Piguet Manufactura Suiza",
    width: 800,
    height: 600,
  },
  omega: {
    src: "/images/pieces/omega.jpg",
    alt: "Omega Speedmaster / Seamaster Cronógrafo",
    width: 800,
    height: 600,
  },
  breitling: {
    src: "/images/pieces/breitling.jpg",
    alt: "Breitling Navitimer cronógrafo de aviación",
    width: 800,
    height: 600,
  },
  chopard: {
    src: "/images/pieces/chopard.jpg",
    alt: "Chopard Ginebra cronógrafo y lujo",
    width: 800,
    height: 600,
  },
  seikoVintage: {
    src: "/images/pieces/seiko-vintage.jpg",
    alt: "Seiko Vintage movimiento automático japonés",
    width: 800,
    height: 600,
  },
  seiko5: {
    src: "/images/pieces/seiko-5.jpg",
    alt: "Seiko 5 Automático clásico",
    width: 800,
    height: 600,
  },
};

// ─── FEATURED PIECES — ANTIQUES & SILVERWARE ─────────────────────────────────
export const antiqueImages: Record<string, PieceImage | null> = {
  silverRing: {
    src: "/images/pieces/silver-ring.jpg",
    alt: "Anillo artesanal en plata 925",
    width: 800,
    height: 600,
  },
  silverChain: {
    src: "/images/pieces/silver-chain.jpg",
    alt: "Cadena de plata trabajada y verificada",
    width: 800,
    height: 600,
  },
  silverKnife: {
    src: "/images/pieces/silver-knife.jpg",
    alt: "Cuchillo de plata de colección histórica",
    width: 800,
    height: 600,
  },
  bayonet: {
    src: "/images/pieces/bayonet.jpg",
    alt: "Bayoneta militar histórica de época",
    width: 800,
    height: 600,
  },
  collectible: {
    src: "/images/pieces/collectible.jpg",
    alt: "Antigüedad ornamental y curiosidad europea",
    width: 800,
    height: 600,
  },
};
