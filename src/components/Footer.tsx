import { BRAND, whatsappHref, instagramHref } from "@/config/brand";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer
      id="pie"
      className="bg-zinc-950 border-t border-white/5 py-12 md:py-16"
      aria-label="Pie de página"
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <p className="font-serif text-parchment text-xl mb-2">{BRAND.name}</p>
            <p className="text-parchment/40 font-sans text-xs tracking-widest uppercase mb-4">
              {BRAND.tagline}
            </p>
            <p className="text-parchment/40 font-sans text-sm leading-relaxed">
              Especialistas en relojería de colección y antigüedades.
              Relojes de lujo, Seiko vintage, platería y piezas de coleccionista.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Navegación del pie">
            <p className="text-parchment/40 font-sans text-xs tracking-widest uppercase mb-4">
              Secciones
            </p>
            <ul className="space-y-2">
              {[
                { href: "#coleccion", label: "Colección" },
                { href: "#local", label: "El Local" },
                { href: "#reseñas", label: "Reseñas" },
                { href: "#contacto", label: "Contacto & Horarios" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-parchment/50 hover:text-brass font-sans text-sm transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="text-parchment/40 font-sans text-xs tracking-widest uppercase mb-4">
              Contacto directo
            </p>
            <div className="space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-parchment/60 hover:text-brass font-sans text-sm transition-colors duration-200"
              >
                <span aria-hidden="true">📱</span> WhatsApp
              </a>
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-parchment/60 hover:text-brass font-sans text-sm transition-colors duration-200"
              >
                <span aria-hidden="true">📸</span> @{BRAND.instagramHandle}
              </a>
              <div className="text-parchment/40 font-sans text-sm space-y-0.5">
                <p>{BRAND.hours.weekdays}</p>
                <p>{BRAND.hours.saturday}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-parchment/25 font-sans text-xs">
            © {currentYear} {BRAND.name} · Todos los derechos reservados
          </p>
          <p className="text-parchment/20 font-sans text-xs">
            Hecho con atención al detalle
          </p>
        </div>
      </div>
    </footer>
  );
}
