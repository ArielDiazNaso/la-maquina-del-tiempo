"use client";

import { BRAND, whatsappHref } from "@/config/brand";

export type ServiceItem = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  features: string[];
  clientQuote: string;
  inquiryText: string;
};

const SERVICES: ServiceItem[] = [
  {
    id: "cambio-pila",
    icon: "🔋",
    title: "Cambio de Pila con Testeo Instrumental",
    subtitle: "En el acto, frente a tus ojos y con prueba de consumo",
    badge: "Servicio Inmediato",
    description:
      "No dejamos el reloj en una trastienda. Te mostramos la apertura, reemplazamos por batería de óxido de plata o litio de primera línea y medimos el consumo del circuito con probador especializado frente a vos.",
    features: [
      "Trabajo realizado en el momento frente a tus ojos.",
      "Comprobación con aparato probador de carga de pila y consumo del reloj.",
      "Limpieza de bornes y revisión de empaques para evitar filtraciones.",
      "Consejos didácticos de Gustavo para alargar la vida útil del mecanismo.",
    ],
    clientQuote:
      "«Mide con un aparato genial si funciona bien el consumo del reloj y la pila. Te vas 100% seguro.» — Bárbara G.",
    inquiryText: "Hola Gustavo, necesito consultar para cambiar la pila de mi reloj.",
  },
  {
    id: "reparacion-taller",
    icon: "⚙️",
    title: "Taller & Restauración Mecánica y Automática",
    subtitle: "Especialista en devolver la vida a piezas históricas y calibres complejos",
    badge: "Oficio Tradicional",
    description:
      "Desde relojes de 40 o 50 años (Rado, Ricoh, Seiko, Omega) hasta maquinarias modernas. Diagnóstico honesto de ingeniero mecánico: te explicamos con paciencia la causa del problema y alternativas de repuestos.",
    features: [
      "Service completo a maquinarias automáticas y a cuerda (limpieza, aceitado, calibración).",
      "Solución a problemas de atraso o adelanto en cronocomparador.",
      "Reparación de vidrios rotos y extracción de virutas que traban el mecanismo.",
      "Cierre hermético de tapas a presión difíciles sin dañar ni deformar la caja.",
    ],
    clientQuote:
      "«Con una intervención precisa, Gustavo volvió a la vida un reloj de más de 40 años.» — Dr. Pablo Di Feo",
    inquiryText: "Hola Gustavo, tengo un reloj que necesita reparación / service y quisiera que lo veas.",
  },
  {
    id: "mallas-ajustes",
    icon: "⏱️",
    title: "Mallas, Pernos & Ajustes a Medida",
    subtitle: "Soluciones rápidas para que tu reloj calce perfecto y seguro",
    badge: "En el Momento",
    description:
      "Si te queda grande, se te rompió un eslabón o necesitás renovar la estética. Contamos con amplia variedad de mallas en cuero genuino, acero, milanesa o caucho, además de pernos y bucles específicos.",
    features: [
      "Achique y regulación de eslabones en minutos sin rayar el brazalete.",
      "Colocación y adaptación de bucles específicos sin necesidad de cambiar toda la malla.",
      "Reemplazo de pernos y pasadores reforzados para evitar pérdidas accidentales.",
      "Asesoramiento estético personalizado para realzar el estilo de tu pieza.",
    ],
    clientQuote:
      "«En todas las relojerías me decían de cambiar la malla entera, hasta que Gus me consiguió el bucle específico.» — Florencia P.",
    inquiryText: "Hola Gustavo, quisiera consultar por un cambio o ajuste de malla para mi reloj.",
  },
  {
    id: "compra-oro",
    icon: "⚖️",
    title: "Tasación & Compra de Oro y Alhajas",
    subtitle: "Seriedad absoluta, cotización justa y pesaje transparente en balanza digital",
    badge: "Máxima Confianza",
    description:
      "Encontrar un tasador honesto es fundamental. Compramos oro, joyas, cadenitas, anillos y brillantes con evaluación rigurosa en el mostrador frente al cliente, garantizando la mejor cotización de Mar del Plata.",
    features: [
      "Pesaje a la vista en balanza de precisión certificada con lectura digital.",
      "Determinación exacta de kilataje y pureza sin intermediarios.",
      "Pago inmediato en mano con discreción y seguridad.",
      "Asesoramiento sincero sobre si conviene restaurar, conservar o vender tu joya.",
    ],
    clientQuote:
      "«El mejor lugar para la compra y venta de oro en Mar del Plata. Precios justos y total seriedad.» — Andrés V. / Fernanda F.",
    inquiryText: "Hola Gustavo, quisiera coordinar para tasar unas piezas de oro / alhajas con vos.",
  },
  {
    id: "joyeria-pulido",
    icon: "✨",
    title: "Pulido, Lustre & Restauración de Joyas",
    subtitle: "Recuperación de brillo en platería, anillos, cadenas y curiosidades",
    badge: "Cuidado Artesanal",
    description:
      "Lustre a paño y ultrasonido para anillos, medallas, cadenas de plata 925 y oro. Además, recibimos piezas especiales con valor sentimental como relojes de pared, antigüedades náuticas e incluso cajitas musicales.",
    features: [
      "Pulido fino eliminando microrrayas y restaurando el brillo original.",
      "Limpieza profunda no abrasiva que respeta los grabados de orfebre.",
      "Restauración de objetos mecánicos antiguos y curiosidades de colección.",
      "Atención cálida y soluciones a problemas que otros descartaron.",
    ],
    clientQuote:
      "«Se comprometió a arreglarme una cajita musical con mucho valor sentimental y quedó perfecta.» — Pablo C.",
    inquiryText: "Hola Gustavo, me gustaría consultar por el pulido o restauración de una pieza.",
  },
  {
    id: "relojes-coleccion",
    icon: "🏛️",
    title: "Venta de Relojes de Colección & Antigüedades",
    subtitle: "Piezas con alma, importadas de viajes a Suiza y Amsterdam",
    badge: "El Museo de Gustavo",
    description:
      "Una vitrina única donde conviven alta relojería suiza (Rolex, Omega, Breitling, Patek), los venerados Seiko automáticos japoneses de época, platería criolla, bayonetas históricas y objetos de arte del siglo XX.",
    features: [
      "Cada reloj se entrega revisado, lubricado y con garantía de funcionamiento.",
      "Asesoramiento apasionado: te contamos la historia, el calibre y el porqué de cada pieza.",
      "Valores accesibles y coherentes tanto para aficionados como para coleccionistas consagrados.",
      "Piezas reservadas y búsqueda a pedido de referencias específicas de colección.",
    ],
    clientQuote:
      "«El local es como un museo con relojes que no había visto en mi vida. El dueño sabe muchísimo.» — Mariano Q.",
    inquiryText: "Hola Gustavo, estoy buscando un reloj de colección y quisiera saber qué tenés disponible.",
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="bg-obsidian py-20 md:py-28 relative overflow-hidden border-t border-b border-brass/15"
    >
      {/* Decorative background radial aura */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brass/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        {/* Section Header */}
        <header className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 border border-brass/30 bg-brass/10 px-4 py-1.5 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-brass animate-ping" aria-hidden="true" />
            <span className="text-brass text-xs font-sans uppercase tracking-[0.25em] font-semibold">
              Taller &amp; Mostrador en Mar del Plata
            </span>
          </div>

          <h2
            id="services-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-parchment leading-tight mb-5"
          >
            Servicios de Relojería, Taller{" "}
            <em className="text-brass not-italic">&amp; Compra de Oro</em>
          </h2>

          <p className="text-parchment/70 font-sans text-base sm:text-lg leading-relaxed">
            La reputación de Gustavo se forjó con una regla inquebrantable:{" "}
            <strong className="text-parchment font-semibold">
              el trabajo se realiza con honestidad, dedicación y frente a tus ojos
            </strong>
            . Desde un simple cambio de pila hasta la resurrección de un calibre mecánico de hace 50 años.
          </p>

          {/* Quick Pillar Pills */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-sans">
            <span className="bg-zinc-900 border border-white/10 text-parchment/80 px-3 py-1.5 rounded-full flex items-center gap-1.5">
              👁️ Trabajo a la vista
            </span>
            <span className="bg-zinc-900 border border-white/10 text-parchment/80 px-3 py-1.5 rounded-full flex items-center gap-1.5">
              ⚖️ Balanza de precisión digital
            </span>
            <span className="bg-zinc-900 border border-white/10 text-parchment/80 px-3 py-1.5 rounded-full flex items-center gap-1.5">
              ⚡ Probador instrumental de batería
            </span>
            <span className="bg-zinc-900 border border-white/10 text-parchment/80 px-3 py-1.5 rounded-full flex items-center gap-1.5">
              📍 Galería Luro, Local 8
            </span>
          </div>
        </header>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((srv) => (
            <article
              key={srv.id}
              className="bg-zinc-950/80 border border-white/10 hover:border-brass/50 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-brass/10 group"
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-brass/15 border border-brass/30 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {srv.icon}
                  </div>
                  <span className="text-[11px] font-sans font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-brass/10 text-brass border border-brass/30">
                    {srv.badge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-serif text-2xl text-parchment mb-2 group-hover:text-brass transition-colors">
                  {srv.title}
                </h3>
                <p className="text-brass/80 text-xs font-sans tracking-wide uppercase font-medium mb-3">
                  {srv.subtitle}
                </p>

                {/* Description */}
                <p className="text-parchment/70 font-sans text-sm leading-relaxed mb-5">
                  {srv.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2 mb-6 border-t border-white/5 pt-4">
                  {srv.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-parchment/80 font-sans">
                      <span className="text-brass font-bold mt-0.5">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Client Quote snippet */}
                <div className="bg-zinc-900/60 border-l-2 border-brass p-3 rounded-r-xl mb-5">
                  <p className="text-parchment/70 text-xs font-sans italic leading-snug">
                    {srv.clientQuote}
                  </p>
                </div>

                {/* Action button */}
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(srv.inquiryText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-brass text-parchment hover:text-obsidian border border-brass/40 hover:border-brass font-sans text-xs font-bold py-3 rounded-xl transition-all duration-200 min-h-[46px]"
                >
                  <span>Consultar por este servicio</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner: The Gustavo Promise */}
        <div className="bg-gradient-to-r from-brass/20 via-zinc-900 to-brass/15 border border-brass/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl text-center md:text-left">
            <p className="text-brass font-serif text-xs uppercase tracking-[0.25em] mb-1">
              Atención Directa por Gustavo
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-parchment mb-2">
              ¿Tenés un reloj parado o una consulta por tasación?
            </h3>
            <p className="text-parchment/70 font-sans text-sm leading-relaxed">
              Acercate al local en Galería Luro (Local 8) o escribinos por WhatsApp. Sin compromisos, con diagnóstico claro y la honestidad que destacan todos nuestros clientes.
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-brass text-obsidian font-bold font-sans text-sm px-7 py-4 rounded-xl hover:bg-brass-light transition-colors shadow-lg shadow-brass/20 min-h-[50px]"
          >
            Escribir a Gustavo ahora
          </a>
        </div>
      </div>
    </section>
  );
}
