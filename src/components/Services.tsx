"use client";

import { BRAND } from "@/config/brand";

export type CompactService = {
  id: string;
  icon: string;
  title: string;
  badge: string;
  shortDesc: string;
  keyPoints: string[];
  inquiryText: string;
};

const COMPACT_SERVICES: CompactService[] = [
  {
    id: "cambio-pila",
    icon: "🔋",
    title: "Cambio de Pila & Baterías",
    badge: "En el Acto",
    shortDesc:
      "Apertura cuidadosa, cambio por batería de primera calidad y prueba de consumo con tester instrumental en frente tuyo.",
    keyPoints: ["A la vista", "Testeo digital de consumo", "Revisión de empaques"],
    inquiryText: "Hola Gustavo, quisiera consultar para cambiar la pila de mi reloj.",
  },
  {
    id: "reparacion-mecanica",
    icon: "⚙️",
    title: "Service & Reparación Mecánica",
    badge: "Taller Propio",
    shortDesc:
      "Especialista en resucitar calibres a cuerda, automáticos y piezas históricas (Rado, Ricoh, Seiko, Omega, suizos).",
    keyPoints: ["Calibración en cronocomparador", "Cambio de cristales", "Limpieza y aceitado"],
    inquiryText: "Hola Gustavo, tengo un reloj que necesita service / reparación.",
  },
  {
    id: "mallas-pernos",
    icon: "⏱️",
    title: "Mallas, Pernos & Ajustes",
    badge: "En Minutos",
    shortDesc:
      "Achique de eslabones al instante sin marcar la pieza. Variedad de mallas (cuero, acero, caucho) y colocación de bucles.",
    keyPoints: ["Ajuste en minutos", "Pernos reforzados", "Adaptación de bucles"],
    inquiryText: "Hola Gustavo, necesito ajustar o cambiar la malla de mi reloj.",
  },
  {
    id: "compra-oro",
    icon: "⚖️",
    title: "Compra & Tasación de Oro",
    badge: "Balanza de Precisión",
    shortDesc:
      "Pesaje a la vista en balanza digital certificada. Tasación seria, transparente y con la mejor cotización en Mar del Plata.",
    keyPoints: ["Balanza digital visible", "Cotización justa", "Pago inmediato"],
    inquiryText: "Hola Gustavo, quisiera tasar unas piezas de oro / alhajas con vos.",
  },
  {
    id: "joyeria-pulido",
    icon: "✨",
    title: "Pulido & Restauraciones",
    badge: "Artesanal",
    shortDesc:
      "Recuperación de brillo en plata 925 y oro. Arreglo de objetos especiales con valor sentimental (relojes de pared, cajitas musicales).",
    keyPoints: ["Lustre a paño fino", "Plata y oro", "Piezas especiales"],
    inquiryText: "Hola Gustavo, quisiera consultar por el pulido / restauración de una pieza.",
  },
  {
    id: "coleccion-relojes",
    icon: "🏛️",
    title: "Relojes de Colección & Antigüedades",
    badge: "Piezas Únicas",
    shortDesc:
      "Relojes suizos, Seiko vintage automáticos y curiosidades europeas traídas de Suiza y Amsterdam. Garantía y asesoramiento.",
    keyPoints: ["Revisados y lubricados", "Asesoramiento didáctico", "Piezas a pedido"],
    inquiryText: "Hola Gustavo, busco un reloj de colección y quisiera ver qué tenés.",
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="bg-obsidian py-16 md:py-24 relative overflow-hidden border-t border-b border-brass/15"
    >
      <div className="max-w-6xl mx-auto px-5 relative z-10">
        
        {/* Section Header - direct and clear */}
        <header className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 border border-brass/30 bg-brass/10 px-3.5 py-1 rounded-full mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brass animate-ping" aria-hidden="true" />
            <span className="text-brass text-[11px] font-sans uppercase tracking-[0.2em] font-bold">
              Taller &amp; Mostrador en Mar del Plata
            </span>
          </div>

          <h2
            id="services-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-parchment leading-tight mb-3"
          >
            Servicios en el Acto,{" "}
            <em className="text-brass not-italic">frente a tus ojos</em>
          </h2>

          <p className="text-parchment/70 font-sans text-sm sm:text-base leading-relaxed">
            Diagnóstico honesto, instrumental técnico y la calidez que destacan más de 120 opiniones en Google Maps.
          </p>
        </header>

        {/* Compact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10">
          {COMPACT_SERVICES.map((srv) => (
            <article
              key={srv.id}
              className="bg-zinc-950/90 border border-white/10 hover:border-brass/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-brass/5 group"
            >
              <div>
                {/* Header row with icon & badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brass/15 border border-brass/30 flex items-center justify-center text-xl group-hover:scale-105 transition-transform">
                    {srv.icon}
                  </div>
                  <span className="text-[10px] font-sans font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-brass/10 text-brass border border-brass/25">
                    {srv.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl text-parchment mb-2 group-hover:text-brass transition-colors">
                  {srv.title}
                </h3>

                {/* Short Description */}
                <p className="text-parchment/70 font-sans text-xs leading-relaxed mb-3.5">
                  {srv.shortDesc}
                </p>

                {/* Mini pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {srv.keyPoints.map((pt, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-sans px-2 py-0.5 rounded-md bg-white/5 text-parchment/80 border border-white/5"
                    >
                      ✓ {pt}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick WhatsApp Action */}
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(srv.inquiryText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-zinc-900 hover:bg-brass text-parchment hover:text-obsidian border border-brass/30 hover:border-brass font-sans text-xs font-semibold py-2.5 rounded-xl transition-all duration-150 min-h-[42px]"
              >
                <span>Consultar por WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>

        {/* Small Bottom Info Strip */}
        <div className="bg-zinc-950/70 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">📍</span>
            <div>
              <p className="text-xs font-semibold text-parchment">
                Galería Luro · Local 8 (Mar del Plata)
              </p>
              <p className="text-[11px] text-parchment/60 font-sans">
                Lunes a Viernes 10 a 13:30 / 16:30 a 19:30 · Sábados 10 a 14:00
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-xs font-bold text-brass hover:text-brass-light border border-brass/40 px-4 py-2 rounded-xl hover:bg-brass/10 transition-colors"
          >
            {BRAND.whatsappDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
