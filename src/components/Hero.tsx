import Image from "next/image";
import { BRAND, whatsappHref } from "@/config/brand";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-obsidian"
      aria-label="Presentación principal"
    >
      {/* Background — layered with the storefront photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/watch-display-case.jpg"
          alt="Vitrina con relojes de lujo y colección de La Máquina del Tiempo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Multi-layer gradient for text legibility on mobile */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(14,13,11,1) 0%, rgba(14,13,11,0.85) 45%, rgba(14,13,11,0.4) 75%, rgba(14,13,11,0.2) 100%)",
          }}
          aria-hidden="true"
        />
        {/* Brass accent tint at top */}
        <div
          className="absolute top-0 left-0 right-0 h-32 opacity-30"
          style={{
            background:
              "linear-gradient(to bottom, rgba(185,138,70,0.15) 0%, transparent 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content — bottom-anchored for thumb reach on mobile */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 pb-14 pt-28">
        
        {/* Eyebrow & Google Rating Badge */}
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="text-brass text-xs tracking-[0.25em] uppercase font-sans font-semibold">
            {BRAND.ownerName} · Galería Luro, Mar del Plata
          </span>
          <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[11px] font-sans px-2.5 py-0.5 rounded-full flex items-center gap-1 font-medium">
            ★ {BRAND.stats.rating} en Google (+120 opiniones)
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-parchment leading-[1.08] tracking-tight mb-5 max-w-3xl">
          Relojería, Taller{" "}
          <em className="text-brass not-italic">&amp; Service</em> en el Acto.
        </h1>

        {/* Sub-headline */}
        <p className="text-parchment/80 font-sans text-base sm:text-lg max-w-2xl leading-relaxed mb-6">
          Cambio de pilas con testeo instrumental, reparaciones mecánicas y automáticas, mallas, tasación y compra seria de oro en balanza digital. Todo realizado{" "}
          <strong className="text-parchment font-semibold">en el momento y frente a tus ojos</strong>.
        </p>

        {/* Services Highlight Chips */}
        <div className="flex flex-wrap gap-2 mb-8" aria-label="Servicios clave">
          {[
            "🔋 Cambio de Pila con Probador",
            "⚙️ Service Mecánico & Automático",
            "⚖️ Compra de Oro en Balanza Digital",
            "⏱️ Mallas & Pernos en el Acto",
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs font-sans text-parchment/90 border border-brass/35 rounded-full px-3 py-1 tracking-wide backdrop-blur-md bg-zinc-950/60 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 bg-brass text-obsidian font-bold font-sans text-sm px-6 py-4 rounded-xl min-h-[52px] hover:bg-brass-light transition-colors duration-200 shadow-lg shadow-brass/20"
          >
            Ver Servicios &amp; Taller
            <ArrowDownIcon />
          </a>
          <a
            href="#coleccion"
            className="inline-flex items-center justify-center gap-2 border border-parchment/30 text-parchment font-sans text-sm px-6 py-4 rounded-xl min-h-[52px] hover:border-brass/60 hover:text-brass transition-colors duration-200 backdrop-blur-sm"
          >
            Explorar Colección de Relojes
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold font-sans text-sm px-6 py-4 rounded-xl min-h-[52px] hover:bg-[#20b558] transition-colors duration-200"
          >
            Consultar a Gustavo por WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-40 animate-bounce hidden sm:flex"
        aria-hidden="true"
      >
        <span className="text-parchment/60 text-[10px] font-sans tracking-widest uppercase">deslizar</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 2v10M2 7l5 5 5-5" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}

function ArrowDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 2v10M2 7l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
