import { useState } from 'react';
import {
  Clock,
  Facebook,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import {
  CONTACT_INFO,
  EVENT_TYPE_OPTIONS,
  WHATSAPP_NUMBER,
} from '../data/menuData';

export function WhatsAppSection() {
  const [eventType, setEventType] = useState<string>(EVENT_TYPE_OPTIONS[0]);
  const [guestCount, setGuestCount] = useState('20');

  const parsedGuests = Number.parseInt(guestCount, 10);
  const validGuests = Number.isFinite(parsedGuests) && parsedGuests >= 1;

  const messageText = [
    'Hola, Las Moritas. Me gustaría información y cotización:',
    `Tipo de evento: ${eventType}`,
    `Número de personas: ${validGuests ? parsedGuests : 'Por confirmar'}`,
    'Quiero armar el menú a mi gusto.',
  ].join('\n');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageText,
  )}`;

  const adjustGuests = (delta: number) => {
    const base = validGuests ? parsedGuests : 0;
    const next = Math.max(1, base + delta);
    setGuestCount(String(next));
  };

  return (
    <section
      id="pedidos"
      className="scroll-mt-20 py-16 sm:py-24 bg-lilac-surface border-t border-lilac-border"
    >
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[15px] font-semibold text-gold mb-2">
            Contacto y cotizaciones
          </p>

          <h2 className="font-display text-[32px] sm:text-[44px] leading-[1.12] font-semibold text-morita tracking-tight">
            Pedidos por WhatsApp
          </h2>

          <p className="mt-4 text-[18px] sm:text-[19px] text-morita-muted leading-relaxed max-w-xl mx-auto">
            Menú a petición del cliente, se arma a tu gusto. Indícanos tu tipo
            de evento y número de personas, o escríbenos directamente.
          </p>
        </div>

        <div className="mt-9 bg-cream-soft rounded-3xl border border-lilac-border p-6 sm:p-10 space-y-7">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
            <div className="sm:col-span-7">
              <label
                htmlFor="tipo-evento"
                className="block text-[16px] font-semibold text-morita-ink mb-2"
              >
                Tipo de evento
              </label>
              <select
                id="tipo-evento"
                value={eventType}
                onChange={(event) => setEventType(event.target.value)}
                className="w-full min-h-[54px] px-4 py-3 text-[17px] text-morita-ink bg-cream border border-lilac-border rounded-xl focus:border-morita cursor-pointer"
              >
                {EVENT_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="numero-personas"
                className="block text-[16px] font-semibold text-morita-ink mb-2"
              >
                Número de personas
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => adjustGuests(-5)}
                  aria-label="Restar 5 personas"
                  className="inline-flex items-center justify-center w-12 h-[54px] rounded-xl bg-cream border border-lilac-border text-morita-ink hover:bg-gold-tint transition-colors shrink-0 cursor-pointer"
                >
                  <Minus className="w-5 h-5" aria-hidden="true" />
                </button>
                <input
                  id="numero-personas"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={500}
                  value={guestCount}
                  onChange={(event) => setGuestCount(event.target.value)}
                  className="w-full min-h-[54px] px-3 py-3 text-center text-[19px] font-semibold tabular-nums text-morita-ink bg-cream border border-lilac-border rounded-xl focus:border-morita"
                />
                <button
                  type="button"
                  onClick={() => adjustGuests(5)}
                  aria-label="Sumar 5 personas"
                  className="inline-flex items-center justify-center w-12 h-[54px] rounded-xl bg-cream border border-lilac-border text-morita-ink hover:bg-gold-tint transition-colors shrink-0 cursor-pointer"
                >
                  <Plus className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[68px] px-6 py-4 rounded-2xl bg-whatsapp hover:bg-whatsapp-dark border-2 border-gold-soft/85 text-cream-soft text-[20px] sm:text-[22px] font-semibold inline-flex items-center justify-center gap-3 transition-colors duration-150"
            >
              <MessageCircle className="w-7 h-7 shrink-0" aria-hidden="true" />
              <span>Enviar mensaje por WhatsApp</span>
            </a>

            <p className="mt-3 text-center text-[16px] text-morita-muted tabular-nums">
              WhatsApp: {CONTACT_INFO.phone}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left pt-8 border-t border-lilac-border">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-gold shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-[14px] font-medium text-morita-muted">
                Teléfono / WhatsApp
              </p>
              <p className="text-[17px] font-semibold text-morita-ink mt-0.5 tabular-nums">
                {CONTACT_INFO.phone}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Facebook className="w-5 h-5 text-gold shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-[14px] font-medium text-morita-muted">
                Facebook
              </p>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[17px] font-semibold text-morita hover:text-morita-dark underline underline-offset-4 mt-0.5 inline-block break-all"
              >
                {CONTACT_INFO.facebookLabel}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-[14px] font-medium text-morita-muted">
                Dirección
              </p>
              <p className="text-[16px] font-semibold text-morita-ink mt-0.5 leading-relaxed">
                {CONTACT_INFO.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-gold shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-[14px] font-medium text-morita-muted">
                Atención
              </p>
              <p className="text-[16px] font-semibold text-morita-ink mt-0.5">
                {CONTACT_INFO.schedule}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
