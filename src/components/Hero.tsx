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
          className="object-cover object-center brightness-[0.7] contrast-[1.1]"
        />

        {/* Multi-layer atmospheric dark scrim & gradient overlay for maximum contrast and legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/75"
          aria-hidden="true"
        />

        {/* Radial vignette for focus on text */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(14,13,11,0.85)_100%)]"
          aria-hidden="true"
        />

        {/* Subtle warm brass ambient light at top corner */}
        <div
          className="absolute top-0 right-0 w-96 h-96 bg-brass/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Content — bottom-anchored with solid readable typography */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 pb-12 pt-28">
        
        {/* Semi-transparent protective card container on mobile for guaranteed legibility */}
        <div className="max-w-3xl">
          
          {/* Eyebrow & Google Rating Badge */}
          <div className="flex flex-wrap items-center gap-2 mb-3.5">
            <span className="text-brass-light text-xs tracking-[0.25em] uppercase font-sans font-bold drop-shadow-sm">
              {BRAND.ownerName} · Galería Luro, Local 8
            </span>
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[11px] font-sans px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold backdrop-blur-md shadow-sm">
              ★ {BRAND.stats.rating} en Google (+120 opiniones)
            </span>
          </div>

          {/* Headline with strong, crisp drop-shadow */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-parchment leading-[1.1] tracking-tight mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Relojería, Taller{" "}
            <em className="text-brass not-italic">&amp; Service</em> en el Acto.
          </h1>

          {/* Sub-headline */}
          <p className="text-parchment/90 font-sans text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-6 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
            Cambio de pilas con testeo instrumental, reparaciones mecánicas y automáticas, mallas, tasación y compra seria de oro en balanza digital. Todo realizado{" "}
            <strong className="text-white font-semibold underline decoration-brass/60 underline-offset-4">
              en el momento y frente a tus ojos
            </strong>
            .
          </p>

          {/* Services Highlight Chips - compact & touch-friendly */}
          <div className="flex flex-wrap gap-2 mb-8" aria-label="Servicios clave">
            {[
              "🔋 Cambio de Pila con Probador",
              "⚙️ Service Mecánico & Automático",
              "⚖️ Compra de Oro en Balanza Digital",
              "⏱️ Mallas & Pernos en el Acto",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs font-sans text-parchment border border-brass/30 rounded-full px-3 py-1.5 tracking-wide backdrop-blur-md bg-black/60 shadow-md font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 bg-brass text-obsidian font-bold font-sans text-sm px-6 py-3.5 rounded-xl min-h-[50px] hover:bg-brass-light transition-colors duration-200 shadow-lg shadow-black/60"
            >
              Ver Servicios &amp; Taller
              <ArrowDownIcon />
            </a>
            <a
              href="#coleccion"
              className="inline-flex items-center justify-center gap-2 border border-parchment/35 bg-black/40 text-parchment font-sans text-sm px-6 py-3.5 rounded-xl min-h-[50px] hover:border-brass hover:text-brass transition-colors duration-200 backdrop-blur-md shadow-md"
            >
              Explorar Colección de Relojes
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold font-sans text-sm px-6 py-3.5 rounded-xl min-h-[50px] hover:bg-[#20b558] transition-colors duration-200 shadow-md"
            >
              Escribir a Gustavo por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 2v10M2 7l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
