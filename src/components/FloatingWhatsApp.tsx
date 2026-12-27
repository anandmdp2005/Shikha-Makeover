import { MessageCircle } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export function FloatingWhatsApp() {
  return (
    <a
      href={SALON_INFO.generalWhatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp at ${SALON_INFO.whatsappDisplay}`}
      className="fixed right-3 bottom-17 z-40 inline-flex items-center gap-2 rounded-full border border-white/25 bg-whatsapp px-3.5 py-2.5 text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp md:right-6 md:bottom-6 md:px-4.5 md:py-3"
    >
      <MessageCircle className="h-4.5 w-4.5 shrink-0 md:h-5 md:w-5" aria-hidden="true" />
      <span className="text-xs font-semibold tracking-wide whitespace-nowrap tabular-nums md:text-sm">
        {SALON_INFO.whatsappDisplay}
      </span>
    </a>
  );
}
