export default function CollectorNote() {
  return (
    <section
      id="nota-coleccionista"
      aria-labelledby="collector-heading"
      className="bg-parchment-dark py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-3xl mx-auto text-center md:text-left">
          {/* Decorative rule */}
          <div
            className="flex items-center gap-4 mb-8 md:justify-start justify-center"
            aria-hidden="true"
          >
            <div className="h-px flex-1 max-w-[80px] bg-brass/40" />
            <span className="text-brass text-xl">⌚</span>
            <div className="h-px flex-1 max-w-[80px] bg-brass/40" />
          </div>

          <p className="text-brass font-sans text-xs tracking-[0.3em] uppercase mb-5 opacity-80">
            Nota para Coleccionistas
          </p>
          <h2
            id="collector-heading"
            className="font-serif text-3xl sm:text-4xl text-ink leading-tight mb-6"
          >
            No todo lo valioso está en la vitrina.
          </h2>

          <div className="space-y-5 text-ink/70 font-sans text-base leading-relaxed">
            <p>
              La selección visible en nuestro local es sólo una parte del
              acervo. Relojes de alta complicación, herramientas de relojero de
              época, piezas de militaria e ítems de colección especializados se
              administran de manera discreta — reservados para consultas de
              coleccionistas serios, no para venta inmediata a público general.
            </p>
            <p>
              Si buscás algo específico —una referencia puntual de Patek
              Philippe, una bayoneta con procedencia documentada, o un Seiko
              automático de dial particular— no dudes en consultarnos
              directamente. Muchas veces la pieza existe, aunque no esté
              expuesta.
            </p>
          </div>

          {/* Credentials strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {CREDENTIALS.map((c) => (
              <div
                key={c.label}
                className="border-t border-brass/20 pt-5"
              >
                <p className="font-serif text-ink text-2xl mb-1">{c.value}</p>
                <p className="text-ink/50 font-sans text-sm">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const CREDENTIALS = [
  { value: "Suiza & Amsterdam", label: "Origen de piezas selectas" },
  { value: "Coleccionistas", label: "Piezas reservadas para inquilinos" },
  { value: "Consulta directa", label: "La vía más rápida para encontrar algo" },
];
