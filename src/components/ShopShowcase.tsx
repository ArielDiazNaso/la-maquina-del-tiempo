import Image from "next/image";
import { shopPhotos } from "@/data/media";
import { BRAND } from "@/config/brand";

export default function ShopShowcase() {
  return (
    <section
      id="local"
      aria-labelledby="shop-heading"
      className="bg-obsidian py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5">
        {/* Section header */}
        <header className="mb-14 md:mb-16">
          <p className="text-brass text-xs tracking-[0.3em] uppercase font-sans mb-3 opacity-80">
            El Local
          </p>
          <h2
            id="shop-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-parchment leading-tight mb-5 max-w-2xl"
          >
            Un local con carácter,{" "}
            <em className="text-brass not-italic">décadas de criterio.</em>
          </h2>
          <p className="text-parchment/60 font-sans text-base leading-relaxed max-w-xl">
            Cada pieza en nuestra vitrina fue elegida con deliberación — no para
            llenar espacio, sino porque merece estar. Muchos de nuestros
            relojes y antigüedades fueron adquiridos en viajes específicos a
            Suiza y Amsterdam, donde el mercado relojero y de colección es
            incomparable.
          </p>
        </header>

        {/* Photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-16">
          {shopPhotos.map((photo, i) => (
            <figure
              key={photo.src}
              className={`relative overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 ${
                i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""
              }`}
              aria-label={photo.caption}
            >
              <div
                className={`relative w-full ${
                  i === 0 ? "aspect-[3/4] sm:aspect-[16/9] lg:aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Gradient overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
                  style={{
                    background: "linear-gradient(to top, rgba(14,13,11,0.7) 0%, transparent 100%)",
                  }}
                  aria-hidden="true"
                />
              </div>
              {photo.caption && (
                <figcaption className="absolute bottom-3 left-4 right-4 text-parchment/80 text-xs font-sans tracking-wide">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>

        {/* Story cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {STORY_POINTS.map((pt) => (
            <article
              key={pt.title}
              className="bg-zinc-900/60 border border-white/5 rounded-2xl p-6"
            >
              <div
                className="w-10 h-10 rounded-xl bg-brass/10 border border-brass/20 flex items-center justify-center mb-4 text-brass text-lg"
                aria-hidden="true"
              >
                {pt.icon}
              </div>
              <h3 className="font-serif text-parchment text-lg mb-2">{pt.title}</h3>
              <p className="text-parchment/50 font-sans text-sm leading-relaxed">{pt.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const STORY_POINTS = [
  {
    icon: "✈️",
    title: "Piezas traídas del mundo",
    body: `Suiza, Amsterdam y otros mercados de colección europeos. ${BRAND.ownerName} viaja para traer piezas que no se consiguen en el mercado local.`,
  },
  {
    icon: "🔍",
    title: "Criterio de coleccionista",
    body: "Cada pieza es evaluada en detalle — movimiento, dial, caja, documentación. Nada entra a la vitrina sin pasar ese filtro.",
  },
  {
    icon: "⚖️",
    title: "Verificación y transparencia",
    body: "Platería pesada en balanza de precisión, relojes revisados por su funcionamiento. Lo que ves es lo que es.",
  },
];
