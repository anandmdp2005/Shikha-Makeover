import { useState } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import {
  SALON_SERVICES,
  buildServiceWhatsAppUrl,
  type ServiceCategory,
} from '../data/salonData';
import { SalonImage } from './SalonImage';
import { ServiceIllustration } from './ServiceIllustration';

const FILTER_OPTIONS: { value: ServiceCategory; label: string }[] = [
  { value: 'all', label: 'All Services (12)' },
  { value: 'bridal', label: 'Bridal & Wedding' },
  { value: 'party', label: 'Party & Natural' },
  { value: 'styling', label: 'Hair & Draping' },
];

interface ServiceSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function ServiceSection({ onOpenBooking }: ServiceSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    selectedCategory === 'all'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <section id="services" className="scroll-mt-16 border-t border-hairline bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.06em] text-gold">Our Makeup Menu</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
              Services at Shikha Makeover
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Every service is customised to your outfit, skin tone, and comfort. Book directly on
              WhatsApp with your preferred service pre-filled.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter makeup services"
            className="flex flex-wrap gap-1.5 rounded-lg border border-hairline/70 bg-beige/55 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(option.value)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent sm:text-sm ${
                    isSelected
                      ? 'bg-white text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-hairline bg-ivory transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-soft hover:shadow-md"
            >
              <div className="relative overflow-hidden bg-blush/35">
                {service.image ? (
                  <SalonImage
                    src={service.image}
                    alt={service.imageAlt || `${service.name} at Shikha Makeover`}
                    fallbackTitle={service.name}
                    className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <ServiceIllustration
                    kind={service.illustrationKey || 'hd'}
                    title={service.name}
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs text-muted tabular-nums">
                  {String(service.id).padStart(2, '0')}
                  <span aria-hidden="true" className="mx-1.5 text-gold">
                    ·
                  </span>
                  <span>{service.categoryLabel}</span>
                </p>

                <h3 className="mt-1.5 text-2xl font-semibold text-ink">{service.name}</h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <div className="mt-5 border-t border-hairline/80 pt-4">
                  <a
                    href={buildServiceWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-4 py-2.5 text-sm font-medium text-white hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Consultation & Group Booking Banner */}
        <div className="mt-14 flex flex-col gap-5 rounded-lg border border-hairline bg-gradient-to-r from-blush/65 via-ivory to-beige/75 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.06em] text-gold">
              Wedding &amp; Family Appointments
            </p>
            <h3 className="mt-1.5 text-2xl font-semibold text-ink sm:text-3xl">
              Planning bridal and guest makeup together?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Share your wedding date, number of family members, and preferred timing to reserve
              slots in advance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Bridal & Family Group Booking')}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-rose-accent px-6 py-3 text-sm font-medium text-white shadow-xs hover:bg-rose-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent whitespace-nowrap shrink-0"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Request Group Slot</span>
          </button>
        </div>
      </div>
    </section>
  );
}
