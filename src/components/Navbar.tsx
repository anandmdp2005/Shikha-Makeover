import { useEffect, useState } from 'react';
import { Home, Images, MapPin, Sparkles, Star } from 'lucide-react';

const TOP_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
] as const;

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'contact', label: 'Contact', icon: MapPin },
] as const;

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = TOP_NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-13 border-b bg-white/95 backdrop-blur-md transition-shadow duration-200 md:h-[68px] ${
          scrolled ? 'border-hairline shadow-xs' : 'border-hairline/70'
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-[0.04em] text-ink hover:text-rose-accent sm:text-2xl"
          >
            SHIKHA MAKEOVER
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-7"
          >
            {TOP_NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-rose-accent' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-gold transition-transform duration-200 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-md bg-rose-accent px-3.5 py-2 text-xs font-medium text-white shadow-xs hover:bg-rose-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Book Appointment
          </button>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed right-0 bottom-0 left-0 z-40 h-14 border-t border-hairline bg-white/98 backdrop-blur-md md:hidden"
      >
        <div className="grid h-full grid-cols-5">
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap ${
                  isActive ? 'text-rose-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-[2px] w-8 bg-gold"
                  />
                )}
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
