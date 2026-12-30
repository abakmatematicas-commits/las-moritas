import { Header } from './components/Header';
import { MenuSection } from './components/MenuSection';
import { OrnamentDivider } from './components/OrnamentDivider';
import { SafeFoodImage } from './components/SafeFoodImage';
import { WhatsAppSection } from './components/WhatsAppSection';
import {
  CONTACT_INFO,
  HERO_IMAGE,
  LOGO_ASSET,
  MENU_SECTIONS,
} from './data/menuData';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-morita-ink flex flex-col">
      <Header />

      <main className="flex-1">
        {/* 1. Inicio */}
        <section
          id="inicio"
          className="scroll-mt-20 pt-8 pb-14 sm:pt-12 sm:pb-20 bg-cream"
        >
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 text-center lg:text-left">
                <div className="mx-auto lg:mx-0 w-48 sm:w-56 -mt-4 -mb-4">
                  <img
                    src={LOGO_ASSET}
                    alt="Logo de Las Moritas"
                    className="w-full h-auto mix-blend-multiply"
                  />
                </div>

                <p className="text-[16px] font-semibold text-gold mt-2 mb-2">
                  Cocina mexicana y banquetes
                </p>

                <h1 className="font-display text-[44px] sm:text-[54px] lg:text-[60px] leading-[1.06] font-bold text-morita tracking-tight">
                  {CONTACT_INFO.businessName}
                </h1>

                <p className="mt-3 font-display text-[24px] sm:text-[27px] leading-snug text-gold">
                  {CONTACT_INFO.tagline}
                </p>

                <p className="mt-4 text-[18px] text-morita-muted leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Menú a petición del cliente, se arma a tu gusto. Pregunta por
                  WhatsApp.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5">
                  <a
                    href="#menu-normal"
                    className="inline-flex items-center justify-center px-7 py-4 min-h-[54px] rounded-full bg-morita hover:bg-morita-dark border border-gold-soft/70 text-cream-soft text-[17px] font-semibold transition-colors duration-150 whitespace-nowrap"
                  >
                    Ver secciones
                  </a>

                  <a
                    href="#pedidos"
                    className="inline-flex items-center justify-center px-7 py-4 min-h-[54px] rounded-full bg-cream-soft hover:bg-gold-tint text-morita-ink border border-lilac-border text-[17px] font-semibold transition-colors duration-150 whitespace-nowrap"
                  >
                    Ir a contacto
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SafeFoodImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  aspectClassName="aspect-[16/10]"
                  loading="eager"
                  className="border-2 border-lilac-border shadow-[0_18px_40px_-24px_rgba(20,107,62,0.32)]"
                />
              </div>
            </div>

            <div className="mt-12 sm:mt-14 pt-6 border-t border-lilac-border flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-2 text-[16px] text-morita-muted">
              <span>Menú normal</span>
              <span aria-hidden="true" className="text-gold-soft">·</span>
              <span>Menú para diabéticos</span>
              <span aria-hidden="true" className="text-gold-soft">·</span>
              <span>Desayunos y cenas</span>
              <span aria-hidden="true" className="text-gold-soft">·</span>
              <span>Taquizas para eventos</span>
              <span aria-hidden="true" className="text-gold-soft">·</span>
              <span>Cenas navideñas y Año Nuevo</span>
            </div>
          </div>
        </section>

        <div className="bg-cream px-5 sm:px-8">
          <div className="max-w-[1160px] mx-auto">
            <OrnamentDivider />
          </div>
        </div>

        {/* Secciones 2 a 6 */}
        {MENU_SECTIONS.map((section, index) => (
          <MenuSection
            key={section.id}
            section={section}
            reverse={index % 2 === 1}
            alternateSurface={index % 2 === 1}
          />
        ))}

        {/* 7. Contacto y único botón grande de WhatsApp */}
        <WhatsAppSection />
      </main>

      <footer className="bg-cream border-t border-lilac-border py-10">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="font-display text-[22px] font-semibold text-morita">
              {CONTACT_INFO.businessName}
            </p>
            <p className="text-[15px] text-morita-muted">
              {CONTACT_INFO.tagline}
            </p>
          </div>
          <div className="text-[15px] text-morita-muted space-y-1 sm:text-right">
            <p>{CONTACT_INFO.address}</p>
            <p>
              <span>WhatsApp: {CONTACT_INFO.phone}</span>
              <span className="mx-2 text-gold-soft" aria-hidden="true">·</span>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-morita hover:text-morita-dark underline underline-offset-4"
              >
                {CONTACT_INFO.facebookLabel}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
