"use client";

import { useEffect } from "react";
import Image from "next/image";
import { type Piece } from "@/data/pieces";
import { watchImages, antiqueImages } from "@/data/media";
import { BRAND } from "@/config/brand";

interface PieceDetailModalProps {
  piece: Piece | null;
  onClose: () => void;
}

export default function PieceDetailModal({ piece, onClose }: PieceDetailModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (piece) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [piece]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!piece) return null;

  const imageData =
    piece.category === "luxury" || piece.category === "vintage-seiko"
      ? watchImages[piece.imageKey]
      : antiqueImages[piece.imageKey];

  const inquiryMessage = `Hola ${BRAND.ownerName}, estuve leyendo la historia de "${piece.name}" (${piece.brand || "Antigüedad"}) en tu web y me gustaría consultar disponibilidad o coordinar para verla.`;
  const inquiryHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(inquiryMessage)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-piece-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card / Bottom-Sheet for Mobile */}
      <div className="relative w-full sm:max-w-2xl bg-zinc-950 border border-brass/30 sm:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl shadow-black z-10 max-h-[90vh] sm:max-h-[85vh] flex flex-col animate-in fade-in slide-in-from-bottom duration-300">
        
        {/* Sticky Header with Close Button */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-zinc-950/90 backdrop-blur-sm z-20">
          <div className="flex items-center gap-2">
            <span className="text-brass font-serif text-xs uppercase tracking-widest">
              Ficha Histórica &amp; Colección
            </span>
            {piece.badge && (
              <span className="bg-brass/20 text-brass text-[10px] font-sans px-2 py-0.5 rounded-full border border-brass/40">
                {piece.badge}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar ficha histórica"
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-parchment transition-colors min-h-[44px] min-w-[44px]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-6 space-y-6">
          
          {/* Main Visual & Key Specs */}
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="relative w-full sm:w-56 aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 flex-shrink-0">
              {imageData?.src ? (
                <Image
                  src={imageData.src}
                  alt={imageData.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 224px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl opacity-30">
                  ⌚
                </div>
              )}
              {piece.era && (
                <span className="absolute bottom-2 right-2 bg-black/70 text-parchment/80 text-[10px] tabular-nums font-sans px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {piece.era}
                </span>
              )}
            </div>

            <div className="flex-1">
              {piece.brand && (
                <p className="text-brass font-sans text-xs uppercase tracking-[0.25em] mb-1">
                  {piece.brand}
                </p>
              )}
              <h3 id="modal-piece-title" className="font-serif text-2xl sm:text-3xl text-parchment leading-tight mb-2">
                {piece.name}
              </h3>
              <p className="text-parchment/70 font-sans text-sm mb-4 leading-relaxed">
                {piece.description}
              </p>

              {/* Badges / Specs Pill Group */}
              <div className="flex flex-wrap gap-2 text-xs">
                {piece.origin && (
                  <span className="bg-zinc-900 border border-white/10 text-parchment/80 px-2.5 py-1 rounded-lg">
                    📍 {piece.origin}
                  </span>
                )}
                {piece.movementOrMaterial && (
                  <span className="bg-zinc-900 border border-white/10 text-parchment/80 px-2.5 py-1 rounded-lg">
                    ⚙️ {piece.movementOrMaterial}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Historical Narrative Section */}
          <div className="border-t border-white/10 pt-5 space-y-5">
            
            {/* Story 1: Origen */}
            <div className="bg-zinc-900/40 border border-brass/15 rounded-2xl p-4 sm:p-5">
              <h4 className="flex items-center gap-2 text-brass font-serif text-lg mb-2">
                <span className="text-base">📜</span> Origen e Historia
              </h4>
              <p className="text-parchment/80 font-sans text-sm leading-relaxed">
                {piece.history.originStory}
              </p>
            </div>

            {/* Story 2: Importancia Histórica / Hito */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-4 sm:p-5">
              <h4 className="flex items-center gap-2 text-parchment font-serif text-lg mb-2">
                <span className="text-base">⚡</span> Significado &amp; Hito Relojero
              </h4>
              <p className="text-parchment/70 font-sans text-sm leading-relaxed">
                {piece.history.historicalSignificance}
              </p>
            </div>

            {/* Story 3: Apunte de Gustavo / Coleccionista */}
            <div className="bg-brass/5 border border-brass/25 rounded-2xl p-4 sm:p-5">
              <h4 className="flex items-center gap-2 text-brass font-serif text-lg mb-2">
                <span className="text-base">🔍</span> El Ojo del Coleccionista
              </h4>
              <p className="text-parchment/80 font-sans text-sm leading-relaxed italic">
                &ldquo;{piece.history.collectorNotes}&rdquo;
              </p>
            </div>

            {/* Curated Details Checklist */}
            {piece.history.curatedDetails && piece.history.curatedDetails.length > 0 && (
              <div>
                <h5 className="text-parchment/50 font-sans text-xs uppercase tracking-widest mb-3">
                  Detalles de manufactura verificados
                </h5>
                <ul className="space-y-2">
                  {piece.history.curatedDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-parchment/80 font-sans">
                      <span className="text-brass mt-0.5">✦</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Modal Sticky Bottom Action Bar */}
        <div className="p-4 bg-zinc-950 border-t border-white/10 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <p className="text-parchment/40 text-xs font-sans text-center sm:text-left hidden sm:block">
            {piece.byRequestOnly
              ? "Pieza reservada bajo consulta particular"
              : "Disponible para coordinar visita en el local"}
          </p>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="hidden sm:inline-flex items-center justify-center border border-white/15 text-parchment/70 font-sans text-sm px-5 py-3 rounded-xl hover:text-white hover:border-white/30 transition-colors"
            >
              Cerrar
            </button>
            <a
              href={inquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brass text-obsidian font-bold font-sans text-sm px-6 py-3.5 rounded-xl hover:bg-brass-light transition-colors min-h-[48px] shadow-lg shadow-brass/20"
            >
              <WhatsAppSmallIcon />
              Consultar a Gustavo por esta pieza
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}

function WhatsAppSmallIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
