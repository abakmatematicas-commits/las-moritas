import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LOGO_ASSET } from '../data/menuData';

const NAV_LINKS = [
  { href: '#menu-normal', label: 'Menú' },
  { href: '#diabeticos', label: 'Diabéticos' },
  { href: '#desayunos-cenas', label: 'Desayunos' },
  { href: '#taquizas', label: 'Taquizas' },
  { href: '#navidad', label: 'Navidad' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-lilac-border">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#inicio"
          className="flex items-center gap-2 whitespace-nowrap shrink-0"
          aria-label="Las Moritas - Inicio"
        >
          <span className="w-11 h-11 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={LOGO_ASSET}
              alt="Logo de Las Moritas"
              className="w-full h-full object-contain scale-125 mix-blend-multiply"
            />
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-morita">
            Las Moritas
          </span>
        </a>

        <nav
          aria-label="Secciones principales"
          className="hidden md:flex items-center gap-6 text-[16px] font-medium text-morita-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-morita-dark transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-gold-soft"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#pedidos"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[15px] font-semibold text-morita-ink bg-cream-soft hover:bg-gold-tint border border-lilac-border rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
          >
            Contacto
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-morita-ink hover:bg-lilac-surface transition-colors"
          >
            {menuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="md:hidden bg-cream-soft border-t border-lilac-border px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 px-2 text-lg font-medium text-morita-ink border-b border-lilac-border/60 last:border-b-0 hover:text-morita"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#pedidos"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex items-center justify-center px-5 py-3.5 text-lg font-semibold text-morita-ink bg-gold-tint border border-lilac-border rounded-full transition-colors min-h-[50px]"
          >
            Contacto
          </a>
        </nav>
      )}
    </header>
  );
}
