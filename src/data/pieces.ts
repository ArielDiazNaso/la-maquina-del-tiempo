/**
 * ============================================================
 *  PIECES DATA — Curated watches, antiques & silverware
 *  Includes historical context, provenance, and horological facts.
 * ============================================================
 */

export type Category =
  | "all"
  | "luxury"
  | "vintage-seiko"
  | "silverware"
  | "bayonets";

export type Piece = {
  id: string;
  name: string;
  brand?: string;
  category: Exclude<Category, "all">;
  /** Short marketing line displayed on the card */
  description: string;
  /** Badge tag, e.g. "Suizo", "Vintage", "Colección" */
  badge?: string;
  /** Rough era or year range for display (tabular-nums) */
  era?: string;
  /** Movement or material info */
  movementOrMaterial?: string;
  /** Origin country/region */
  origin?: string;
  /** Rich historical context & lore about the piece or model */
  history: {
    originStory: string;
    historicalSignificance: string;
    collectorNotes: string;
    curatedDetails?: string[];
  };
  /** True = kept for collectors / on-request only */
  byRequestOnly?: boolean;
  imageKey: string;
};

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "Todo" },
  { id: "luxury", label: "Lujo & Suizos" },
  { id: "vintage-seiko", label: "Seiko Vintage & Automático" },
  { id: "silverware", label: "Platería" },
  { id: "bayonets", label: "Bayonetas & Colección" },
];

export const PIECES: Piece[] = [
  // ── LUXURY & SWISS WATCHES ─────────────────────────────────────────────────
  {
    id: "rolex-01",
    name: "Rolex Oyster / Submariner Heritage",
    brand: "Rolex",
    category: "luxury",
    description:
      "Icono de la relojería suiza hermética. Piezas seleccionadas en viajes a Suiza y colecciones privadas.",
    badge: "Suizo",
    era: "1960 – 2000",
    movementOrMaterial: "Automático / Calibre Manufactura Rolex",
    origin: "Ginebra, Suiza",
    history: {
      originStory:
        "Creado bajo el legado de Hans Wilsdorf, quien patentó la primera caja impermeable del mundo en 1926 (la 'Oyster'). La durabilidad y precisión de estos modelos los convirtió en el estándar absoluto de expediciones polares, buceo profesional y diplomacia internacional.",
      historicalSignificance:
        "Fue el reloj pionero en certificar la estanqueidad absoluta a profundidades submarinas récord y en introducir el rotor Perpetual bidireccional en 1931.",
      collectorNotes:
        "Las unidades de época con esferas 'tritium' que han envejecido hacia tonos crema o café cálido (patina tropical) son tesoros irrepetibles codiciados en las subastas de Ginebra.",
      curatedDetails: [
        "Caja Oyster con corona enroscada Twinlock/Triplock.",
        "Bisel giratorio bidireccional / unidireccional de fricción suave.",
        "Calibre mecánico con espiral Parachrom y certificado de cronómetro.",
      ],
    },
    imageKey: "rolex",
  },
  {
    id: "patek-01",
    name: "Patek Philippe Calatrava / Gran Complicación",
    brand: "Patek Philippe",
    category: "luxury",
    description:
      "La cima indiscutida de la alta relojería ginebrina. Complicaciones y esmaltados de manufactura familiar.",
    badge: "Alta Relojería",
    era: "1950 – 1990",
    movementOrMaterial: "Cuerda Manual / Micro-rotor Automático",
    origin: "Plan-les-Ouates, Ginebra",
    byRequestOnly: true,
    history: {
      originStory:
        "Fundada en 1839 por Antoine Norbert de Patek y Adrien Philippe (inventor del sistema de corona sin llave). Desde entonces, ha vestido a la realeza europea, desde la Reina Victoria hasta científicos y estadistas mundiales.",
      historicalSignificance:
        "El lema histórico 'Nunca un Patek Philippe es del todo tuyo; suyo es el placer de custodiarlo hasta la siguiente generación' refleja su condición de joya patrimonial más que de mero instrumento de medición.",
      collectorNotes:
        "Mantener estas piezas bajo custodia privada es un principio de Gustavo: no se exhiben en la calle para preservar su estado y reserva ante coleccionistas con cita previa.",
      curatedDetails: [
        "Acabados a mano con Côtes de Genève y biselado Anglage.",
        "Esferas con números aplicados o esmaltado Grand Feu.",
        "Sello Patek Philippe garantizando tolerancia de precisión estricta.",
      ],
    },
    imageKey: "patek",
  },
  {
    id: "vacheron-01",
    name: "Vacheron Constantin Patrimony / Historiques",
    brand: "Vacheron Constantin",
    category: "luxury",
    description:
      "La manufactura más antigua del mundo en producción continua ininterrumpida desde 1755.",
    badge: "Ginebra 1755",
    era: "1960 – 1985",
    movementOrMaterial: "Oro 18k / Movimiento Ultraplano",
    origin: "Ginebra, Suiza",
    byRequestOnly: true,
    history: {
      originStory:
        "Jean-Marc Vacheron abrió su taller en Ginebra en 1755. Ni guerras mundiales, ni revoluciones, ni crisis económicas interrumpieron jamás la manufactura de sus piezas.",
      historicalSignificance:
        "La Cruz de Malta en su logotipo rinde tributo al componente histórico que limitaba la tensión del muelle real para mantener una marcha regular y constante.",
      collectorNotes:
        "Las cajas ultraplanas de mediados del siglo XX en oro amarillo y oro rosa son el culmen del diseño formal sobrio y aristocrático.",
      curatedDetails: [
        "Punzón de Ginebra (Poinçon de Genève) grabado en puentes.",
        "Grosor de caja inferior a 6mm en modelos ultraplanos.",
        "Manecillas de hoja dorada sobre esferas opalinas plateadas.",
      ],
    },
    imageKey: "vacheron",
  },
  {
    id: "audemars-01",
    name: "Audemars Piguet Haute Horlogerie",
    brand: "Audemars Piguet",
    category: "luxury",
    description:
      "Nacido en el Valle de Joux en 1875. Maestría independiente y audacia mecánica vanguardista.",
    badge: "Le Brassus",
    era: "1970 – 2000",
    movementOrMaterial: "Acero / Oro / Calibre Extra-Plano",
    origin: "Valle de Joux, Suiza",
    history: {
      originStory:
        "Jules Louis Audemars y Edward Auguste Piguet unieron sus talentos en Le Brassus, cuna de los maestros más virtuosos de las complicaciones astronómicas y repetidores de minutos.",
      historicalSignificance:
        "En 1972 revolucionaron la relojería para siempre al demostrar que el acero inoxidable noble, con acabados a mano superiores al oro, podía liderar la alta relojería mundial.",
      collectorNotes:
        "Pieza seleccionada durante expediciones de búsqueda a casas de subasta y anticuarios en Suiza y Países Bajos.",
      curatedDetails: [
        "Bisel con tornillos geométricos pulidos y cepillados en contraste.",
        "Esfera con patrón de grabado guilloché 'Tapisserie'.",
        "Brazalete integrado con caída ergonómica continua.",
      ],
    },
    imageKey: "audemars",
  },
  {
    id: "omega-01",
    name: "Omega Speedmaster & Seamaster Vintage",
    brand: "Omega",
    category: "luxury",
    description:
      "El cronógrafo que conquistó la Luna y las profundidades del océano. Calibres legendarios de rueda de pilares.",
    badge: "Suizo / Espacial",
    era: "1960 – 2000",
    movementOrMaterial: "Calibre Lemania / 321 / 861 / 1120 Automático",
    origin: "Biel / Bienne, Suiza",
    history: {
      originStory:
        "Fundada por Louis Brandt en 1848, Omega se ganó la reputación de cronometrador oficial de los Juegos Olímpicos desde 1932 y proveedor de las fuerzas aéreas de los Aliados.",
      historicalSignificance:
        "En 1965, la NASA sometió a pruebas destructivas extremas (temperaturas de -18°C a +93°C, vibraciones violentas y descompresión) a diversos cronógrafos: sólo el Speedmaster resistió sin fallar un segundo, acompañando el alunizaje del Apolo 11 en 1969.",
      collectorNotes:
        "Tanto los modelos con cristal Hesalite original como los Seamaster 'pie-pan' o los de esfera oscura son pilares que todo coleccionista debe tener en su vitrina.",
      curatedDetails: [
        "Escala taquimétrica exterior icónica.",
        "Cristal de plexiglás curvado con logo Omega secreto grabado al centro.",
        "Caja con asas facetadas en forma de lira ('lyre lugs').",
      ],
    },
    imageKey: "omega",
  },
  {
    id: "breitling-01",
    name: "Breitling Navitimer & Aviación Militar",
    brand: "Breitling",
    category: "luxury",
    description:
      "La regla de cálculo circular que permitió a los aviadores navegar antes de la era de los ordenadores.",
    badge: "Aviación",
    era: "1960 – 1990",
    movementOrMaterial: "Cronógrafo Mecánico de Precisión",
    origin: "Grenchen, Suiza",
    history: {
      originStory:
        "Léon Breitling se especializó desde 1884 en cronógrafos e instrumentos de a bordo para velocistas y pilotos. En 1952 lanzó el Navitimer en colaboración con la Aircraft Owners and Pilots Association (AOPA).",
      historicalSignificance:
        "Su bisel giratorio con regla de cálculo logarítmica permitía a los aviadores calcular consumo de combustible, velocidad de ascenso y distancia en pleno vuelo sin tocar papel ni calculadora.",
      collectorNotes:
        "Un ejemplar con historia aeronáutica tangible; piezas traídas directamente tras revisión en talleres relojeros especializados.",
      curatedDetails: [
        "Bisel estriado de fácil agarre para uso con guantes de vuelo.",
        "Esfera compleja de triple sub-dial con altísima legibilidad de contraste.",
        "Calibre cronográfico de accionamiento rápido y preciso.",
      ],
    },
    imageKey: "breitling",
  },
  {
    id: "chopard-01",
    name: "Chopard Ginebra Mille Miglia / Clásico",
    brand: "Chopard",
    category: "luxury",
    description:
      "Unión de la alta orfebrería ginebrina y la pasión por el automovilismo clásico de época.",
    badge: "Ginebra",
    era: "1970 – 2000",
    movementOrMaterial: "Automático / Oro & Acero Noble",
    origin: "Ginebra, Suiza",
    history: {
      originStory:
        "Fundada en 1860 por Louis-Ulysse Chopard en Sonvilier, combinó desde sus inicios la exactitud cronométrica de bolsillo con la tradición orfebre de gemas y metales preciosos.",
      historicalSignificance:
        "Famosa por su patrocinio histórico de la legendaria carrera de coches clásicos 'Mille Miglia' en Italia y sus piezas de elegancia cortesana ginebrina.",
      collectorNotes:
        "Excelente estado estético y mecánico; la corona y los pulsadores mantienen el tacto firme original de fábrica.",
      curatedDetails: [
        "Caja con proporciones clásicas y pulido espejo.",
        "Detalles inspirados en el diseño italiano y la artesanía suiza.",
        "Fondos de caja grabados con sellos de autenticidad suizos.",
      ],
    },
    imageKey: "chopard",
  },

  // ── VINTAGE & AUTOMATIC SEIKO ──────────────────────────────────────────────
  {
    id: "seiko-01",
    name: "Seiko Vintage Automático Suwa / Daini",
    brand: "Seiko",
    category: "vintage-seiko",
    description:
      "Movimientos automáticos de manufactura integral propia. Una de las joyas más buscadas por coleccionistas consagrados.",
    badge: "Culto Coleccionista",
    era: "1965 – 1982",
    movementOrMaterial: "Calibres Automáticos 'Magic Lever' Manufactura",
    origin: "Tokio / Nagano, Japón",
    history: {
      originStory:
        "Durante las décadas de 1960 y 1970, las dos fábricas internas de Seiko (Suwa Seikosha y Daini Seikosha) compitieron ferozmente entre sí para crear el mejor reloj del planeta, venciendo incluso a las casas suizas en los ensayos de precisión del Observatorio de Neuchâtel.",
      historicalSignificance:
        "Mientras los compradores no experimentados a veces lo confunden con relojes comunes, los verdaderos relojeros y coleccionistas saben que los calibres automáticos de esta época fueron ensamblados con tolerancias excepcionales y el legendario sistema de cuerda bidireccional 'Magic Lever'.",
      collectorNotes:
        "En el local de Gustavo se destacan especialmente porque representan la mayor relación entre valor histórico, fiabilidad mecánica de acero y apreciación en el mercado vintage.",
      curatedDetails: [
        "Esferas 'Sunburst' originales con tipografía facetada japonesa.",
        "Cajas con la gramática de diseño 'Grammar of Design' de Taro Tanaka.",
        "Rotor con carga eficiente que sigue funcionando impecable tras 50 años.",
      ],
    },
    imageKey: "seikoVintage",
  },
  {
    id: "seiko-02",
    name: "Seiko 5 Automático de Época",
    brand: "Seiko",
    category: "vintage-seiko",
    description:
      "Los cinco atributos que definieron al reloj mecánico diario indestructible de los años 70.",
    badge: "Clásico Japonés",
    era: "1970 – 1985",
    movementOrMaterial: "Calibre Automático 6309 / 7009",
    origin: "Japón",
    history: {
      originStory:
        "Lanzado en 1963, el concepto 'Seiko 5' nació con 5 promesas inquebrantables: cuerda automática, ventanilla única de día y fecha, resistencia al agua, corona empotrada a las 4 en punto y caja/brazalete ultra durables.",
      historicalSignificance:
        "Democratizó la mecánica de precisión para toda una generación en todo el mundo y acompañó desde expedicionarios hasta la vida cotidiana.",
      collectorNotes:
        "Contamos con unidades preservadas con sus cuadrantes intactos y calibres lubricados listos para usarse a diario.",
      curatedDetails: [
        "Corona a las 4:00 horas para mayor comodidad en la muñeca.",
        "Doble calendario con cambio rápido.",
        "Caja de acero inoxidable macizo con cristal Hardlex mineral.",
      ],
    },
    imageKey: "seiko5",
  },

  // ── SILVERWARE / PLATERÍA ──────────────────────────────────────────────────
  {
    id: "silver-ring-01",
    name: "Anillos de Plata 925 de Orfebre",
    category: "silverware",
    description:
      "Platería artesanal cincelada. Diseños de época y piezas con sellos de punzón de platero.",
    badge: "Plata 925",
    era: "Piezas de época",
    movementOrMaterial: "Plata Esterlina Ley 925",
    origin: "Tradición Platera / Buenos Aires",
    history: {
      originStory:
        "La tradición de la orfebrería criolla y europea en el Río de la Plata se remonta al Virreinato, donde la plata no sólo era moneda sino expresión de arte y linaje.",
      historicalSignificance:
        "Cada anillo presenta motivos cincelados a buril, grabados de autor o engarces que hoy en día la joyería industrial fundida a máquina ya no produce.",
      collectorNotes:
        "Todas las piezas son autenticadas en pureza y gramaje en nuestra balanza de precisión de mostrador.",
      curatedDetails: [
        "Punzón visible de ley 925 o contraste de orfebre.",
        "Plata maciza sin enchapados superficiales.",
        "Pátina natural respetada para resaltar los relieves artísticos.",
      ],
    },
    imageKey: "silverRing",
  },
  {
    id: "silver-chain-01",
    name: "Cadenas de Plata Maciza Pesada",
    category: "silverware",
    description:
      "Eslabones clásicos en distintos calibres y gramajes verificados en balanza de precisión.",
    badge: "Balanza de Precisión",
    era: "Clásicos Atemporales",
    movementOrMaterial: "Plata 925 / Pesaje Oficial",
    origin: "Orfebrería Nacional y Europea",
    history: {
      originStory:
        "Eslabones tejido espiga, cola de zorro, barbada y marinero trabajados artesanalmente. En la tienda de Gustavo, cada cadena es pesada minuciosamente frente al visitante.",
      historicalSignificance:
        "La platería pesada ha sido históricamente un valor refugio contra fluctuaciones económicas y una joya de uso cotidiano indestructible.",
      collectorNotes:
        "Cierres de mosquetón o timón originales con remaches reforzados para máxima seguridad.",
      curatedDetails: [
        "Gramaje exacto informado con decimales.",
        "Eslabones soldados individualmente para evitar cortes.",
        "Brillo suave pulido a paño sin químicos abrasivos.",
      ],
    },
    imageKey: "silverChain",
  },
  {
    id: "silver-knife-01",
    name: "Cuchillos Criollos de Plata & Antiguos",
    category: "silverware",
    description:
      "Hojas de época con cabos y vainas en plata cincelada por maestros plateros rioplatenses.",
    badge: "Antigüedad / Criollo",
    era: "Siglo XIX – XX",
    movementOrMaterial: "Acero al Carbono / Plata Cincelada",
    origin: "Río de la Plata / Solingen",
    history: {
      originStory:
        "Cuchillos criollos con hojas legendarias importadas de Solingen (Alemania) o Sheffield (Inglaterra), engarzadas en el país con cabos y vainas cinceladas a mano en plata por plateros tradicionales.",
      historicalSignificance:
        "Eran símbolos de honor, hombría y status en las estancias y tertulias del siglo XIX y principios del XX.",
      collectorNotes:
        "Piezas con pátina histórica de colección; muchas de ellas reservadas para entendidos en cuchillería histórica.",
      curatedDetails: [
        "Hoja de acero al carbono forjado con cuño de fábrica visible.",
        "Vaina con puntera y traba cincelada con flores o figuras gauchescas.",
        "Excelente balance entre hoja y empuñadura de plata.",
      ],
    },
    imageKey: "silverKnife",
  },

  // ── BAYONETS & COLLECTIBLES ────────────────────────────────────────────────
  {
    id: "bayonet-01",
    name: "Bayonetas Históricas de Colección",
    category: "bayonets",
    description:
      "Militaria de época con marcajes de arsenal originales. Piezas de archivo histórico documentado.",
    badge: "Militaria / Colección",
    era: "1890 – 1945",
    movementOrMaterial: "Acero Militar Forjado / Madera / Cuero",
    origin: "Alemania / Europa / Argentina",
    byRequestOnly: true,
    history: {
      originStory:
        "Bayonetas reglamentarias pertenecientes a los grandes conflictos de fines del siglo XIX y las guerras mundiales, como los modelos Mauser de arsenales de Spandau, Solingen o Fabricaciones Militares.",
      historicalSignificance:
        "Testigos directos de la historia geopolítica mundial. Cada marcaje numérico, letra de arsenal y cuño de inspección cuenta la unidad militar y el año exacto de forja.",
      collectorNotes:
        "Piezas mantenidas estrictamente bajo consulta de coleccionistas o historiadores. No son para uso ordinario ni exhibición abierta masiva.",
      curatedDetails: [
        "Números de serie coincidentes en hoja y vaina en piezas selectas.",
        "Mecanismo de anclaje de resorte al cañón operativo.",
        "Marcajes de fabricante legibles en el recazo de la hoja.",
      ],
    },
    imageKey: "bayonet",
  },
  {
    id: "collectible-01",
    name: "Curiosidades & Antigüedades Europeas",
    category: "bayonets",
    description:
      "Objetos ornamentales, instrumentos científicos náuticos y rarezas adquiridas en Amsterdam y Suiza.",
    badge: "Piezas Únicas",
    era: "1900 – 1960",
    movementOrMaterial: "Bronce / Cobre / Cristal Antiguo",
    origin: "Amsterdam / Suiza / Europa",
    history: {
      originStory:
        "Piezas rescatadas en anticuarios y ferias especializadas de Amsterdam (Países Bajos) y Suiza durante las búsquedas directas de Gustavo.",
      historicalSignificance:
        "Desde escafandras decorativas y brújulas náuticas de bitácora hasta pequeños relojes de chimenea en bronce dorado que decoraban salones europeos.",
      collectorNotes:
        "Cada objeto tiene procedencia y una conversación que contar cuando visitás el local.",
      curatedDetails: [
        "Materiales nobles: latón pesado, cobre martillado y vidrio soplado.",
        "Pátina del tiempo conservada sin alteraciones químicas agresivas.",
        "Ideales para bibliotecas, estudios y colecciones de gabinete de curiosidades.",
      ],
    },
    imageKey: "collectible",
  },
];
