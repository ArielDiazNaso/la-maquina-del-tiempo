"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BRAND, whatsappHref } from "@/config/brand";

const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#coleccion", label: "Colección" },
  { href: "#local", label: "El Local" },
  { href: "#reseñas", label: "Reseñas (4.9 ⭐)" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-obsidian/95 backdrop-blur-md border-b border-brass/20 shadow-xl shadow-black/80"
            : "bg-gradient-to-b from-black/80 via-black/40 to-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            className="flex flex-col leading-none group"
            aria-label={`${BRAND.name} — inicio`}
          >
            <span className="font-serif text-brass text-[10px] tracking-[0.25em] uppercase font-semibold drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              Relojería · Galería Luro
            </span>
            <span className="font-serif text-parchment text-lg sm:text-xl font-bold tracking-tight group-hover:text-brass transition-colors duration-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {BRAND.name}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navegación principal">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs lg:text-sm text-parchment/85 hover:text-brass transition-colors duration-200 tracking-wide font-sans font-medium drop-shadow-sm"
              >
                {l.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-1.5 bg-brass text-obsidian text-xs lg:text-sm font-bold px-4 py-2 rounded-full hover:bg-brass-light transition-all duration-200 min-h-[42px] shadow-lg shadow-black/40"
            >
              <WhatsAppIcon />
              Consultar
            </a>
          </nav>

          {/* Mobile: WhatsApp CTA + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="inline-flex items-center gap-1.5 bg-brass text-obsidian text-xs font-bold px-3.5 py-2 rounded-full min-h-[44px] hover:bg-brass-light transition-colors shadow-md shadow-black/50"
            >
              <WhatsAppIcon size={15} />
              WhatsApp
            </a>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              className="w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-full text-parchment bg-black/40 border border-white/10 hover:text-brass transition-colors min-h-[44px] min-w-[44px]"
            >
              <span
                className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
          onClick={closeMenu}
          aria-hidden="true"
        />
        {/* Sheet — slides from right */}
        <nav
          aria-label="Menú móvil"
          className={`absolute top-0 right-0 h-full w-72 max-w-[85vw] bg-zinc-950 border-l border-brass/25 flex flex-col pt-20 pb-8 px-6 transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-brass/70 px-2 mb-2 font-semibold">
              Navegación
            </span>
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={closeMenu}
                className="text-parchment/85 hover:text-brass font-serif text-xl py-3 px-2 border-b border-white/5 transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-4 pt-6 border-t border-white/10">
            <div className="bg-zinc-900/70 p-3 rounded-xl border border-white/5">
              <p className="text-xs text-brass font-semibold mb-0.5">Galería Luro · Local 8</p>
              <p className="text-[11px] text-parchment/60">Mar del Plata · Trabajo a la vista</p>
              <p className="text-[11px] text-brass-light font-mono mt-1">{BRAND.whatsappDisplay}</p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-brass text-obsidian font-bold py-3.5 rounded-xl min-h-[50px] text-sm hover:bg-brass-light transition-colors shadow-lg shadow-black/50"
            >
              <WhatsAppIcon size={18} />
              Consultar por WhatsApp
            </a>
            <p className="text-parchment/30 text-[11px] text-center font-serif italic">
              &ldquo;Buena vida. Atte.&rdquo;
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
