"use client";

import { useState } from "react";
import { REAL_REVIEWS, type RealReview } from "@/data/reviews";
import { BRAND, whatsappHref } from "@/config/brand";

type FilterCategory = "all" | "service" | "reparacion" | "oro";

export default function Reviews() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filtered =
    activeFilter === "all"
      ? REAL_REVIEWS
      : REAL_REVIEWS.filter((r) => r.serviceCategory === activeFilter);

  return (
    <section
      id="reseñas"
      aria-labelledby="reviews-heading"
      className="bg-parchment-dark py-20 md:py-28 relative overflow-hidden text-ink"
    >
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-200/60 border border-amber-300 text-amber-900 text-xs font-sans px-3.5 py-1 rounded-full mb-3 font-semibold">
              <GoogleIcon />
              <span>Google Reviews Verificadas · Galería Luro</span>
            </div>

            <h2
              id="reviews-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink leading-tight mb-3"
            >
              Opiniones de quienes ya{" "}
              <em className="text-brass-dark not-italic font-normal">confiaron su reloj</em>
            </h2>

            <p className="text-ink/70 font-sans text-sm sm:text-base max-w-xl">
              Reseñas auténticas y espontáneas dejadas por clientes en Google Maps.
              Transparencia, honestidad y el clásico cierre de Gustavo:{" "}
              <strong className="text-ink font-semibold">&ldquo;Buena vida. Atte.&rdquo;</strong>
            </p>
          </div>

          {/* Google Score Badge */}
          <div className="bg-white/90 border border-black/10 rounded-2xl p-5 shadow-sm flex items-center gap-5 flex-shrink-0">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-bold text-ink leading-none">
                  {BRAND.stats.rating}
                </span>
                <span className="text-ink/40 text-sm font-sans">/ 5.0</span>
              </div>
              <div className="flex gap-0.5 my-1.5" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="text-ink/60 text-xs font-sans">
                {BRAND.stats.totalReviews} opiniones en Google Maps
              </p>
            </div>
            <div className="h-12 w-px bg-black/10" aria-hidden="true" />
            <div className="text-xs text-ink/75 font-sans space-y-0.5">
              <p className="font-semibold text-ink">100% Clientes Reales</p>
              <p className="text-emerald-700 font-medium">✓ Máxima Calificación</p>
              <p className="text-ink/50">Mar del Plata</p>
            </div>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 -mx-5 px-5 md:mx-0 md:px-0">
          {[
            { id: "all", label: "Todas las opiniones" },
            { id: "service", label: "🔋 Cambio de Pila & Service" },
            { id: "reparacion", label: "⚙️ Reparación de Relojes" },
            { id: "oro", label: "⚖️ Compra de Oro & Tasación" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id as FilterCategory)}
              className={`flex-shrink-0 text-xs font-sans px-4 py-2 rounded-full border transition-all duration-200 min-h-[40px] whitespace-nowrap ${
                activeFilter === cat.id
                  ? "bg-ink text-parchment border-ink font-semibold shadow-sm"
                  : "bg-white/60 text-ink/70 border-black/10 hover:border-black/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reviews Horizontal Mobile Scroll / Grid on Desktop */}
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 pb-6 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-x-visible md:mx-0 md:px-0"
          role="list"
        >
          {filtered.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>

        {/* Footer CTA of Reviews */}
        <div className="mt-8 text-center">
          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-ink/80 hover:text-ink font-sans text-xs sm:text-sm font-semibold underline underline-offset-4 transition-colors"
          >
            <span>Ver todas las reseñas completas en Google Maps</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: RealReview }) {
  return (
    <article
      role="listitem"
      className="min-w-[310px] sm:min-w-[340px] snap-start md:min-w-0 flex-shrink-0 bg-white/95 border border-black/10 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
    >
      <div>
        {/* Top meta */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-ink text-sm font-sans">{review.author}</span>
            </div>
            {review.badge && (
              <p className="text-[11px] text-amber-800 font-sans font-medium">{review.badge}</p>
            )}
            <p className="text-[11px] text-ink/40 font-sans">{review.timeAgo}</p>
          </div>

          <span className="text-[10px] font-sans font-medium px-2.5 py-1 rounded-full bg-parchment-dark text-ink/80 border border-black/5 whitespace-nowrap">
            {review.serviceTag}
          </span>
        </div>

        {/* Rating Stars */}
        <div className="flex gap-0.5 mb-3" aria-label={`${review.rating} de 5 estrellas`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} size={14} />
          ))}
        </div>

        {/* Review body */}
        <blockquote className="text-ink/80 font-sans text-xs sm:text-sm leading-relaxed mb-4">
          &ldquo;{review.text}&rdquo;
        </blockquote>

        {/* Highlights Pills */}
        {review.highlights && review.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {review.highlights.map((h, i) => (
              <span
                key={i}
                className="text-[10px] font-sans px-2 py-0.5 bg-amber-50 text-amber-900 border border-amber-200/60 rounded-md"
              >
                ✓ {h}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Owner Reply if present */}
      {review.ownerReply && (
        <div className="mt-3 pt-3 border-t border-black/5 bg-parchment/40 -mx-6 -mb-6 p-4 rounded-b-2xl">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-brass-dark mb-1 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-brass-dark" />
            <span>Respuesta de Gustavo (Propietario):</span>
          </div>
          <p className="text-ink/75 font-sans text-xs italic leading-snug">
            &ldquo;{review.ownerReply}&rdquo;
          </p>
        </div>
      )}
    </article>
  );
}

function StarIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="#D97706"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  );
}
