/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Star,
} from 'lucide-react';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GallerySection } from './components/GallerySection';
import { Navbar } from './components/Navbar';
import { SalonImage } from './components/SalonImage';
import { ServiceSection } from './components/ServiceSection';
import { PHOTOS, SALON_INFO } from './data/salonData';

const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Share Your Occasion',
    description:
      'Message us on WhatsApp or tap Book Appointment with your event date and preferred makeup service.',
  },
  {
    number: '02',
    title: 'Personalised Look Plan',
    description:
      'We confirm your slot and discuss outfit colours, skin type, hairstyling, and saree draping needs.',
  },
  {
    number: '03',
    title: 'Ready on Time',
    description:
      'Visit our calm salon near Hanuman Mandir, Dhamdaha Chowk for neat, comfortable, lasting makeup.',
  },
];

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string>('Bridal Makeup');
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | null>(null);

  const openBooking = (serviceName?: string) => {
    setBookingService(serviceName || 'Bridal Makeup');
    setBookingOpen(true);
  };

  const handleCopy = async (value: string, field: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar onOpenBooking={openBooking} />

      <main>
        {/* Home / Hero Section */}
        <section
          id="home"
          className="scroll-mt-16 bg-gradient-to-b from-blush/65 via-ivory to-ivory"
        >
          <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium tracking-[0.06em] text-gold sm:text-sm">
                  Makeup Salon <span aria-hidden="true" className="mx-1.5">·</span> Banmankhi, Bihar
                </p>

                <h1 className="mt-3 text-[clamp(2.65rem,5.4vw,4.35rem)] leading-[1.04] font-semibold tracking-tight text-ink">
                  {SALON_INFO.name}
                </h1>

                <div className="mt-4 h-[1.5px] w-16 bg-gold-soft" aria-hidden="true" />

                <p className="mt-4 max-w-lg font-serif text-2xl italic leading-snug text-rose-accent sm:text-[1.7rem]">
                  &ldquo;{SALON_INFO.subtitle}&rdquo;
                </p>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                  Trusted local makeup salon offering bridal, HD, party, engagement, Haldi, Mehndi,
                  and natural makeup with neat hairstyling and saree draping.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-rose-accent px-6 py-3.5 text-sm font-medium text-white shadow-xs hover:bg-rose-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </button>

                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-md border border-hairline bg-white px-6 py-3.5 text-sm font-medium text-ink hover:border-gold hover:bg-beige/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent whitespace-nowrap"
                  >
                    View Services
                  </a>
                </div>
              </div>

              {/* Framed Editorial Hero Photography */}
              <div className="relative lg:col-span-6 lg:pb-8 lg:pl-8">
                <div className="overflow-hidden rounded-lg border border-hairline bg-white p-2.5 shadow-sm">
                  <SalonImage
                    src={PHOTOS.bridal}
                    alt="Indian bride getting natural bridal makeup and jasmine gajra at a local makeup salon"
                    fallbackTitle={SALON_INFO.brandTitle}
                    loading="eager"
                    className="aspect-[4/3] w-full rounded-md object-cover object-top"
                  />
                </div>

                {/* Subtle Overlapping Secondary Frame on Desktop */}
                <div className="hidden overflow-hidden rounded-lg border border-hairline bg-white p-1.5 shadow-md lg:absolute lg:bottom-0 lg:left-0 lg:block lg:w-44">
                  <SalonImage
                    src={PHOTOS.hairstyling}
                    alt="Traditional Indian low bun bridal hairstyle with fresh white jasmine gajra"
                    fallbackTitle="Hairstyling"
                    loading="eager"
                    className="aspect-[4/3] w-full rounded-sm object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Clean Hairline Summary Strip */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-hairline pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              <a
                href="#reviews"
                className="flex items-center gap-2.5 text-ink hover:text-rose-accent"
              >
                <Star className="h-4 w-4 shrink-0 fill-gold text-gold" aria-hidden="true" />
                <span className="font-medium tabular-nums">
                  {SALON_INFO.googleRating} Stars on Google
                </span>
                <span aria-hidden="true" className="text-muted">·</span>
                <span className="text-muted tabular-nums">
                  {SALON_INFO.googleReviewCount} Reviews
                </span>
              </a>

              <a
                href="#services"
                className="flex items-center gap-2 text-muted hover:text-ink"
              >
                <span className="font-medium text-ink tabular-nums">12</span>
                <span>Makeup &amp; Styling Services</span>
              </a>

              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-ink"
              >
                <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">Dhamdaha Chowk, Banmankhi</span>
              </a>

              <a
                href={SALON_INFO.generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-whatsapp"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-whatsapp" aria-hidden="true" />
                <span className="tabular-nums">{SALON_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* About & Process Section */}
        <section id="about" className="scroll-mt-16 border-t border-hairline bg-beige/40 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-2 lg:order-1 lg:col-span-5">
                <div className="overflow-hidden rounded-lg border border-hairline bg-white p-2.5 shadow-sm">
                  <SalonImage
                    src={PHOTOS.natural}
                    alt="Natural everyday makeup look in calm salon lighting"
                    fallbackTitle="Shikha Makeover"
                    className="aspect-[4/3] w-full rounded-md object-cover object-top"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.06em] text-gold">Our Salon</p>
                <h2 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
                  About Shikha Makeover
                </h2>

                <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                  <p>
                    Shikha Makeover is a local makeup salon in Banmankhi, Bihar, conveniently
                    located near Hanuman Mandir at Dhamdaha Chowk. Our focus is simple: neat,
                    well-blended, natural-looking makeup that feels light and stays fresh through
                    your celebrations.
                  </p>
                  <p>
                    Whether you are preparing for your wedding, engagement, Haldi, Mehndi, or a
                    family gathering, we take time to match your makeup, hairstyling, and saree
                    draping to your outfit and personal comfort in a calm, welcoming setting.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-5 border-t border-hairline pt-6 sm:grid-cols-3">
                  <div>
                    <p className="font-serif text-xl font-semibold text-ink">Skin-Friendly Finish</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Natural coverage suited to Indian skin tones and daylight.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-xl font-semibold text-ink">Complete Styling</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Makeup, traditional hairstyling, and saree draping in one place.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-xl font-semibold text-ink">Personal Care</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Friendly, patient service with clear WhatsApp scheduling.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 3-Step Booking Process */}
            <div className="mt-16 border-t border-hairline pt-12">
              <div className="max-w-lg">
                <p className="text-xs font-medium tracking-[0.06em] text-gold">How Booking Works</p>
                <h3 className="mt-1.5 text-2xl font-semibold text-ink sm:text-3xl">
                  Simple Three-Step Appointments
                </h3>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {BOOKING_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-lg border border-hairline bg-white p-6"
                  >
                    <p className="font-serif text-3xl font-semibold text-gold tabular-nums">
                      {step.number}
                    </p>
                    <h4 className="mt-2 font-serif text-xl font-semibold text-ink">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <ServiceSection onOpenBooking={openBooking} />

        {/* Gallery Section */}
        <GallerySection />

        {/* Google Reviews Section */}
        <section id="reviews" className="scroll-mt-16 border-t border-hairline bg-blush/55 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-medium tracking-[0.06em] text-gold">Verified Rating</p>
              <h2 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
                Google Reviews
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-lg border border-hairline bg-white shadow-sm md:grid-cols-12">
              <div className="flex flex-col items-center justify-center border-b border-hairline bg-gradient-to-b from-ivory to-blush/35 px-8 py-10 text-center md:col-span-5 md:border-r md:border-b-0">
                <p className="font-serif text-6xl font-semibold text-ink tabular-nums">
                  {SALON_INFO.googleRating}
                </p>
                <div
                  className="mt-3 flex items-center gap-1.5 text-gold"
                  role="img"
                  aria-label="5 out of 5 stars on Google"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-5 w-5 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-3 text-base font-medium text-ink tabular-nums">
                  {SALON_INFO.googleReviewCount} Google Reviews
                </p>
                <p className="mt-1 text-xs text-muted">On Google Maps</p>
              </div>

              <div className="flex flex-col justify-center px-7 py-9 sm:px-10 md:col-span-7">
                <h3 className="text-2xl font-semibold text-ink sm:text-[1.75rem]">
                  Read Real Customer Reviews on Google
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  We do not display edited or sample testimonials on our website. Visit our official
                  Google Maps listing to read all {SALON_INFO.googleReviewCount} ratings directly
                  from visitors of Shikha Makeover in Banmankhi.
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-hairline pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted">Listed Name</dt>
                    <dd className="mt-0.5 font-medium text-ink">{SALON_INFO.brandTitle}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Category</dt>
                    <dd className="mt-0.5 font-medium text-ink">{SALON_INFO.category}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-rose-accent px-6 py-3 text-sm font-medium text-white shadow-xs hover:bg-rose-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent whitespace-nowrap"
                  >
                    <span>View All Reviews</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-16 border-t border-hairline bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.06em] text-gold">Visit Us</p>
                <h2 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
                  Contact &amp; Location
                </h2>
                <p className="mt-3 font-serif text-2xl font-medium tracking-wide text-rose-accent">
                  {SALON_INFO.name}
                </p>

                <dl className="mt-6 space-y-5 border-t border-hairline pt-6 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div className="flex-1">
                      <dt className="font-medium text-ink">Address</dt>
                      <dd className="mt-0.5 leading-relaxed text-muted">
                        {SALON_INFO.addressShort}
                      </dd>
                      <button
                        type="button"
                        onClick={() => handleCopy(SALON_INFO.addressFull, 'address')}
                        className="mt-1.5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-rose-accent hover:text-rose-hover"
                      >
                        {copiedField === 'address' ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Address copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-1 h-5 w-5 shrink-0 text-whatsapp"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <dt className="font-medium text-ink">WhatsApp</dt>
                      <dd className="mt-0.5">
                        <a
                          href={SALON_INFO.generalWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted tabular-nums underline decoration-hairline underline-offset-4 hover:text-whatsapp"
                        >
                          {SALON_INFO.whatsappDisplay}
                        </a>
                      </dd>
                      <button
                        type="button"
                        onClick={() => handleCopy(SALON_INFO.whatsappDisplay, 'phone')}
                        className="mt-1.5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-rose-accent hover:text-rose-hover"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Number copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy number</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={SALON_INFO.generalWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 text-sm font-medium text-white shadow-xs hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>

                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-hairline bg-ivory px-5 py-3 text-sm font-medium text-ink hover:border-gold hover:bg-beige/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent whitespace-nowrap"
                  >
                    <Navigation className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-full min-h-[320px] overflow-hidden rounded-lg border border-hairline bg-beige/40 p-2 shadow-sm">
                  <iframe
                    title="Shikha Makeover location on Google Maps"
                    src={SALON_INFO.googleMapsEmbedUrl}
                    className="h-full min-h-[320px] w-full rounded-md border-0 lg:min-h-[400px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-hairline bg-beige/70 pt-14 pb-28 md:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold tracking-[0.04em] text-ink">
                {SALON_INFO.name}
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                &ldquo;{SALON_INFO.subtitle}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-ink">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
                <span className="font-medium tabular-nums">
                  {SALON_INFO.googleRating} Stars
                </span>
                <span aria-hidden="true" className="text-muted">·</span>
                <span className="text-muted tabular-nums">
                  {SALON_INFO.googleReviewCount} Google Reviews
                </span>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-sm font-semibold text-ink">Quick Links</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <a href="#home" className="hover:text-rose-accent">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-rose-accent">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-rose-accent">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-rose-accent">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-rose-accent">
                    Google Reviews
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-rose-accent">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-sm font-semibold text-ink">Salon Details</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {SALON_INFO.addressShort}
              </p>
              <div className="mt-3 flex flex-col gap-2 text-sm">
                <a
                  href={SALON_INFO.generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink tabular-nums hover:text-whatsapp"
                >
                  <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                  <span>{SALON_INFO.whatsappDisplay}</span>
                </a>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted hover:text-rose-accent"
                >
                  <span>Open on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Shikha Makeover. All rights reserved.</span>
            <span>Dhamdaha Chowk, Banmankhi, Bihar 854205</span>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
