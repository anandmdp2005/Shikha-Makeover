import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { GALLERY_ITEMS, SALON_INFO, buildServiceWhatsAppUrl } from '../data/salonData';
import { SalonImage } from './SalonImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const currentItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-16 border-t border-hairline bg-beige/45 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.06em] text-gold">Makeup Looks</p>
            <h2 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
              Photo Gallery
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-muted">
              Natural, realistic salon-style looks across bridal, engagement, party, hairstyling,
              and traditional ceremonies. Tap any photo to view closely.
            </p>
          </div>
          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 text-sm font-medium text-rose-accent underline decoration-gold-soft underline-offset-4 hover:text-rose-hover"
          >
            View latest photos on Google
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-hairline bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-soft hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
            >
              <div className="relative overflow-hidden bg-blush/35">
                <SalonImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/45 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-xs text-gold">{item.styleTag}</p>
                <h3 className="mt-1 text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-muted">
          Illustrative salon-style makeup and hairstyling photographs shown for reference — please
          visit our Google Maps listing or message us on WhatsApp to see actual client photos.
        </p>
      </div>

      {currentItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-ink shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-rose-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-blush/30">
              <SalonImage
                src={currentItem.image}
                alt={currentItem.alt}
                fallbackTitle={currentItem.title}
                loading="eager"
                className="max-h-[68vh] w-full object-contain sm:object-cover sm:object-top"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-ink shadow-xs hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)}
                aria-label="Next photo"
                className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-ink shadow-xs hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 border-t border-hairline px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-muted tabular-nums">
                  {currentItem.styleTag} · Photo {selectedIndex + 1} of {GALLERY_ITEMS.length}
                </p>
                <h3 className="mt-0.5 text-xl font-semibold text-ink">{currentItem.title}</h3>
                <p className="text-sm text-muted">{currentItem.caption}</p>
              </div>
              <a
                href={buildServiceWhatsAppUrl(currentItem.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-4 py-2.5 text-sm font-medium text-white hover:bg-whatsapp-hover whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book This Look</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
