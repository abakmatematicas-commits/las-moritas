import { Leaf } from 'lucide-react';
import { CUSTOM_MENU_MESSAGE, type MenuSectionData } from '../data/menuData';
import { SafeFoodImage } from './SafeFoodImage';

interface MenuSectionProps {
  section: MenuSectionData;
  reverse?: boolean;
  alternateSurface?: boolean;
}

export function MenuSection({
  section,
  reverse = false,
  alternateSurface = false,
}: MenuSectionProps) {
  const isHighlighted = Boolean(section.highlightLabel);

  return (
    <section
      id={section.id}
      className={`scroll-mt-20 py-14 sm:py-20 ${
        isHighlighted
          ? 'bg-gold-tint/55 border-y border-gold-soft/60'
          : alternateSurface
            ? 'bg-lilac-surface/65'
            : 'bg-cream'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div
            className={`lg:col-span-6 ${
              reverse ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <SafeFoodImage
              src={section.image}
              alt={section.imageAlt}
              aspectClassName="aspect-[4/3]"
              className={
                isHighlighted
                  ? 'border-2 border-gold-soft/80 shadow-[0_14px_32px_-20px_rgba(20,107,62,0.28)]'
                  : 'border border-lilac-border'
              }
            />
          </div>

          <div
            className={`lg:col-span-6 ${
              reverse ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            {section.highlightLabel && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-lg bg-morita text-cream-soft text-[15px] font-semibold tracking-tight">
                <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{section.highlightLabel}</span>
              </div>
            )}

            <p className="text-[15px] font-semibold text-gold mb-2">
              {section.number} <span aria-hidden="true">·</span> {section.kicker}
            </p>

            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] font-semibold text-morita tracking-tight">
              {section.title}
            </h2>

            <p className="mt-4 text-[19px] text-morita-muted leading-relaxed max-w-xl">
              {section.subtitle}
            </p>

            <p
              className={`mt-6 pt-5 border-t text-[18px] sm:text-[19px] font-semibold text-gold leading-relaxed max-w-xl ${
                isHighlighted ? 'border-gold-soft/60' : 'border-lilac-border'
              }`}
            >
              {CUSTOM_MENU_MESSAGE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
