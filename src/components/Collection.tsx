"use client";

import { useState } from "react";
import Image from "next/image";
import { PIECES, CATEGORIES, type Category, type Piece } from "@/data/pieces";
import { watchImages, antiqueImages } from "@/data/media";
import { whatsappHref, BRAND } from "@/config/brand";
import PieceDetailModal from "./PieceDetailModal";

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [selectedPiece, setSelectedPiece] = useState<Piece | null>(null);

  const filtered =
    activeCategory === "all"
      ? PIECES
      : PIECES.filter((p) => p.category === activeCategory);

  return (
    <>
      <section
        id="coleccion"
        aria-labelledby="collection-heading"
        className="bg-obsidian py-20 md:py-28"
      >
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <header className="mb-10 md:mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-brass animate-pulse" aria-hidden="true" />
              <p className="text-brass text-xs tracking-[0.3em] uppercase font-sans opacity-90">
                Archivo &amp; Colección Activa
              </p>
            </div>
            <h2
              id="collection-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-parchment leading-tight mb-5 max-w-2xl"
            >
              Piezas con historia,{" "}
              <em className="text-brass not-italic">curadas con criterio.</em>
            </h2>
            <p className="text-parchment/70 font-sans text-sm sm:text-base leading-relaxed max-w-xl">
              Cada reloj y antigüedad custodia un hito mecánico o una época. Tocá{" "}
              <strong className="text-brass font-medium">
                &ldquo;Ver historia &amp; detalles&rdquo;
              </strong>{" "}
              para descubrir el origen de manufactura, el valor para coleccionistas y las anécdotas de cada modelo.
            </p>
          </header>

          {/* Category filters — horizontal scroll on mobile */}
          <div
            className="flex gap-2 overflow-x-auto pb-3 -mx-5 px-5 mb-10 md:flex-wrap md:overflow-x-visible md:mx-0 md:px-0"
            role="tablist"
            aria-label="Filtrar por categoría"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 font-sans text-sm px-4 py-2.5 rounded-full border transition-all duration-200 min-h-[44px] whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-brass text-obsidian border-brass font-bold shadow-md shadow-brass/20"
                    : "border-white/15 text-parchment/70 hover:border-brass/40 hover:text-brass"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-live="polite"
            aria-label={`Piezas: ${filtered.length} resultados`}
          >
            {filtered.map((piece) => (
              <PieceCard
                key={piece.id}
                piece={piece}
                onSelectStory={() => setSelectedPiece(piece)}
              />
            ))}
          </div>

          {/* Footer note */}
          <div className="mt-14 border border-brass/25 bg-gradient-to-r from-brass/10 via-zinc-900/60 to-brass/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-brass/15 border border-brass/30 flex items-center justify-center text-brass text-2xl flex-shrink-0" aria-hidden="true">
                🕰️
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-parchment text-xl mb-2">
                  Piezas de alta colección fuera de mostrador
                </h3>
                <p className="text-parchment/70 font-sans text-sm leading-relaxed max-w-3xl">
                  Por razones de preservación y discreción, ciertas piezas de gran complicación, herramientas de horología suizas y militaria histórica no se exhiben en la vidriera abierta. Si buscás un modelo o calibre específico, Gustavo atiende consultas puntuales de coleccionistas.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 items-center">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-brass text-obsidian font-bold font-sans text-xs px-4 py-2.5 rounded-xl hover:bg-brass-light transition-colors min-h-[44px]"
                  >
                    Consultar a Gustavo por una pieza particular →
                  </a>
                  <span className="text-parchment/40 text-xs font-sans">
                    Respuesta directa por WhatsApp
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Story / Lore Modal */}
      <PieceDetailModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
      />
    </>
  );
}

function PieceCard({
  piece,
  onSelectStory,
}: {
  piece: Piece;
  onSelectStory: () => void;
}) {
  const imageData =
    piece.category === "luxury" || piece.category === "vintage-seiko"
      ? watchImages[piece.imageKey]
      : antiqueImages[piece.imageKey];

  const inquiryMessage = `Hola ${BRAND.ownerName}, me interesa consultar por: ${piece.name}${piece.brand ? ` (${piece.brand})` : ""}`;
  const inquiryHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(inquiryMessage)}`;

  return (
    <article
      role="listitem"
      className="group bg-zinc-950/80 border border-white/10 rounded-2xl overflow-hidden hover:border-brass/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brass/10 flex flex-col"
      aria-label={piece.brand ? `${piece.brand} — ${piece.name}` : piece.name}
    >
      {/* Clickable image area to trigger story */}
      <div
        onClick={onSelectStory}
        className="relative aspect-[4/3] bg-zinc-900 overflow-hidden cursor-pointer"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectStory();
          }
        }}
        aria-label={`Ver historia y detalles de ${piece.name}`}
      >
        {imageData ? (
          <Image
            src={imageData.src}
            alt={imageData.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-108"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-30">
            ⌚
          </div>
        )}

        {/* Hover overlay hint */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
          <span className="bg-obsidian/90 text-brass text-xs font-serif px-3 py-1.5 rounded-full border border-brass/40 backdrop-blur-sm shadow-lg">
            📜 Leer historia de la pieza
          </span>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap pointer-events-none">
          {piece.badge && (
            <span className="bg-obsidian/85 backdrop-blur-md text-brass text-[10px] font-sans font-semibold tracking-wider px-2.5 py-1 rounded-full border border-brass/40 shadow-sm">
              {piece.badge}
            </span>
          )}
          {piece.byRequestOnly && (
            <span className="bg-obsidian/85 backdrop-blur-md text-parchment/80 text-[10px] font-sans tracking-wide px-2 py-1 rounded-full border border-white/15">
              Por consulta
            </span>
          )}
        </div>

        {/* Era badge bottom-right */}
        {piece.era && (
          <span className="absolute bottom-3 right-3 tabular-nums font-sans text-[10px] text-parchment/90 bg-obsidian/85 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 pointer-events-none">
            {piece.era}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        {piece.brand && (
          <p className="text-brass font-sans text-xs tracking-widest uppercase mb-1 font-medium">
            {piece.brand}
          </p>
        )}
        <h3
          onClick={onSelectStory}
          className="font-serif text-parchment text-lg sm:text-xl leading-snug mb-2 cursor-pointer group-hover:text-brass transition-colors"
        >
          {piece.name}
        </h3>
        <p className="text-parchment/65 font-sans text-sm leading-relaxed flex-1 mb-4">
          {piece.description}
        </p>

        {/* Buttons: Ver historia + Consultar WhatsApp */}
        <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
          <button
            type="button"
            onClick={onSelectStory}
            className="inline-flex items-center justify-center gap-2 w-full bg-zinc-900 border border-brass/30 text-brass hover:border-brass hover:bg-brass/10 font-sans text-xs font-semibold py-2.5 rounded-xl transition-all duration-200 min-h-[44px]"
          >
            <span>📜</span>
            <span>Ver historia &amp; ficha técnica</span>
          </button>

          <a
            href={inquiryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 w-full bg-brass/10 hover:bg-brass text-brass hover:text-obsidian font-bold font-sans text-xs py-2.5 rounded-xl transition-all duration-200 min-h-[44px]"
          >
            <span>Consultar por esta pieza</span>
          </a>
        </div>
      </div>
    </article>
  );
}
