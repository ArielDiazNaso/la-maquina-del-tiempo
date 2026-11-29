/**
 * ============================================================
 *  REVIEWS DATA — La Máquina del Tiempo
 *  Reseñas 100% reales de clientes en Google Maps (Mar del Plata).
 * ============================================================
 */

export type RealReview = {
  id: string;
  author: string;
  badge?: string; // e.g. "Local Guide", "Cliente habitual"
  rating: number;
  timeAgo: string;
  text: string;
  serviceCategory: "service" | "reparacion" | "oro" | "atencion" | "coleccion";
  serviceTag: string;
  ownerReply?: string;
  highlights?: string[];
};

export const REAL_REVIEWS: RealReview[] = [
  {
    id: "rev-octavio",
    author: "Octavio A. Casas",
    rating: 5,
    timeAgo: "Hace días",
    serviceCategory: "service",
    serviceTag: "Cambio de Pila & Chequeo",
    text: "Excelente atención. Da gusto encontrar lugares donde realmente se preocupan por hacer bien su trabajo. Llevé mi reloj Tommy Hilfiger por un cambio de pila y destaco enormemente la calidad humana, la calidez en el trato y el compromiso de quien me atendió. No se limitó solo al cambio en sí, sino que se tomó el tiempo de revisar y constatar que toda la maquinaria quedara funcionando a la perfección. Un servicio de total confianza, honestidad y dedicación. Súper recomendable!",
    ownerReply: "Muchísimas gracias, fuiste muy generoso con tus palabras. Te esperamos cuando así lo requieras. Buena vida. Atte.",
    highlights: ["Revisó toda la maquinaria", "Total confianza y honestidad"],
  },
  {
    id: "rev-max-digilio",
    author: "Max Digilio",
    badge: "Local Guide · 40 reseñas",
    rating: 5,
    timeAgo: "Hace un año",
    serviceCategory: "service",
    serviceTag: "Trabajo en el Acto",
    text: "La Mejor Relojería de Mar del Plata y te voy a explicar por qué: Gustavito realiza el trabajo frente a tus ojos. Te explica cada detalle, prueba el funcionamiento y la calidez con la que te atiende es única en la ciudad.",
    ownerReply: "Muchísimas gracias por tus palabras, solamente hice mi trabajo, y de paso tuvimos una buena charla. Buena vida. Atte.",
    highlights: ["Frente a tus ojos", "La mejor de Mar del Plata"],
  },
  {
    id: "rev-fernanda-fava",
    author: "Fernanda Fava",
    rating: 5,
    timeAgo: "Hace 5 meses",
    serviceCategory: "oro",
    serviceTag: "Compra de Oro & Service",
    text: "Encontrar un relojero y tasador de confianza hoy en día no es fácil, por eso recomiendo totalmente a Gustavito en la Galería Luro. Le confié varios de mis relojes para cambio de pilas y también le vendí algunas joyas (anillos, pulseras). Siempre obtuve un trato impecable, precios justos y total seriedad.",
    ownerReply: "Muchísimas gracias, me alegra mucho tu conformidad y que te detengas a manifestarlo. Te esperamos cuando así lo requieras. Buena vida. Atte.",
    highlights: ["Tasador de confianza en Galería Luro", "Precios justos y seriedad"],
  },
  {
    id: "rev-juan-tachella",
    author: "Juan José Tachella",
    badge: "Local Guide · 62 reseñas",
    rating: 5,
    timeAgo: "Hace un mes",
    serviceCategory: "reparacion",
    serviceTag: "Reparación Vintage",
    text: "Un profesional altamente recomendable... en muy poco tiempo me reparó un reloj Rado, con casi 50 años de uso. Muy buena atención y muy honesto también!",
    ownerReply: "Muchísimas gracias por tu comentario. Te esperamos cuando así lo dispongas. Buena vida. Atte.",
    highlights: ["Rado de 50 años reparado", "Muy honesto"],
  },
  {
    id: "rev-dr-difeo",
    author: "Dr. Pablo A. Di Feo",
    rating: 5,
    timeAgo: "Hace 4 meses",
    serviceCategory: "reparacion",
    serviceTag: "Restauración Mecánica",
    text: "Profesionalismo, experiencia, eficacia y valiosa honestidad. Con una intervención precisa, Gustavo volvió a la vida un reloj Ricoh Spacial de más de 40 años.",
    ownerReply: "Muchísimas gracias por tu generosidad y el tiempo tomado para volcar tus palabras en mi página. Buena vida. Atte.",
    highlights: ["Revivió un reloj de más de 40 años", "Precisión y experiencia"],
  },
  {
    id: "rev-catriel-fierro",
    author: "Catriel Fierro",
    rating: 5,
    timeAgo: "Hace un año",
    serviceCategory: "atencion",
    serviceTag: "Experiencia & Conocimiento",
    text: "Buscás la definición de 'profesional' en el diccionario y te aparece la foto de Gustavo. Hablás y aprendés de filosofía, historia, navegación, mecánica y magnetismo mientras te cambia la pila del reloj. Los pibes de hoy dirían 'epicardo'; nosotros decimos 'un grosso'.",
    ownerReply: "Muchísimas gracias por tus palabras, por mi parte también fue un placer haber compartido esa charla. Buena vida y éxito.",
    highlights: ["Aprender de mecánica e historia", "Profesionalismo absoluto"],
  },
  {
    id: "rev-andres-veronica",
    author: "Andrés Verónica Jaime",
    rating: 5,
    timeAgo: "Hace un mes",
    serviceCategory: "oro",
    serviceTag: "Compra y Venta de Oro",
    text: "Excelente la atención de Gustavo, el mejor lugar para la compra y venta de oro.",
    ownerReply: "Muchísimas gracias. Te esperamos cuando así lo requieras. Buena vida. Atte.",
    highlights: ["El mejor lugar para compra y venta de oro"],
  },
  {
    id: "rev-mariano-quirque",
    author: "Mariano Quirque",
    rating: 5,
    timeAgo: "Hace 7 meses",
    serviceCategory: "coleccion",
    serviceTag: "Local Museo & Relojes Únicos",
    text: "Excelente atención de Gustavito, todo el trabajo lo realizó en frente mío y se tomó la molestia de atender a todas mis consultas. El local es un museo con relojes que no había visto en mi vida. 5 estrellas bien merecidas.",
    ownerReply: "Muchísimas gracias. Me alegra mucho tu conformidad tanto del trabajo como de la descripción del local. Buena vida. Atte.",
    highlights: ["El local es un museo", "Trabajo en frente mío"],
  },
  {
    id: "rev-diego-blanco",
    author: "Diego Blanco",
    rating: 5,
    timeAgo: "Hace 3 meses",
    serviceCategory: "reparacion",
    serviceTag: "Cambio de Cristal & Limpieza",
    text: "Llevé un reloj mecánico con el vidrio roto que entró en el mecanismo. Me lo limpiaron y le puso vidrio nuevo. Un capo total, muy contento, re buena atención, este tipo de actitudes son las que ganan clientes!",
    ownerReply: "Muchísimas gracias por tus palabras y tu tiempo. Pasá cuando quieras. Buena vida. Atte.",
    highlights: ["Limpieza interna de vidrios", "Actitud honesta que gana clientes"],
  },
  {
    id: "rev-matias-consiglio",
    author: "Matías Consiglio",
    badge: "Local Guide · 27 reseñas",
    rating: 5,
    timeAgo: "Hace 8 meses",
    serviceCategory: "oro",
    serviceTag: "Compra de Oro & Relojes Especiales",
    text: "Después de muchos años volví del exterior y me resolvieron 2 problemas en relojes muy especiales. Los recomiendo, gente honesta, muy interesantes artículos en exposición y la mejor atención de Gustavito. También compran oro de manera muy seria. Un lugar donde el tiempo parece detenido.",
    ownerReply: "Agradezco tus palabras y me alegró muchísimo volverte a ver. Buena vida. Atte.",
    highlights: ["Compran oro de manera muy seria", "El tiempo parece detenido"],
  },
  {
    id: "rev-mariasol",
    author: "María Sol Agustachis",
    rating: 5,
    timeAgo: "Hace un mes",
    serviceCategory: "reparacion",
    serviceTag: "Arreglo de Reloj & Pulido de Anillo",
    text: "Excelente atención y calidad humana. Gustavo fue súper amable y atento. Me arregló el reloj y me pulió un anillo. Se nota su honestidad, generosidad y buena predisposición. Da gusto encontrar personas que trabajan con tanta dedicación y te atienden tan bien.",
    ownerReply: "Tus palabras son muy emotivas y llegan muy dentro de mí y del local. Te esperamos cuando así lo dispongas. Buena vida. Atte.",
    highlights: ["Pulido de anillo y reloj", "Dedicación y calidad humana"],
  },
  {
    id: "rev-barbara",
    author: "Bárbara García",
    badge: "Local Guide · 28 reseñas",
    rating: 5,
    timeAgo: "Hace 2 años",
    serviceCategory: "service",
    serviceTag: "Testeo Instrumental con Probador",
    text: "Estando unos días en Mardel necesité cambiarle la pila a un reloj. Fui por los comentarios de Google, y la verdad que totalmente cierto. Gustavito es único, te explica lo que hay que hacer, luego mide con un aparato genial si funciona bien el consumo del reloj y la pila. Te vas 100% seguro.",
    ownerReply: "Mil gracias por tu reseña. Un placer haberte recibido. Buena vida. Atte.",
    highlights: ["Mide con probador digital", "Te vas 100% seguro"],
  },
];
