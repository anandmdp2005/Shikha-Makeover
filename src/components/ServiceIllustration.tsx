interface ServiceIllustrationProps {
  kind: 'hd' | 'reception' | 'mehndi' | 'saree' | 'eye' | 'guest';
  title: string;
}

const LABELS: Record<ServiceIllustrationProps['kind'], string> = {
  hd: 'Soft Skin-Like Finish',
  reception: 'Evening Occasion Ready',
  mehndi: 'Festive Pre-Wedding Look',
  saree: 'Traditional Pleat & Pallu',
  eye: 'Defined Kohl & Shimmer',
  guest: 'Family & Group Styling',
};

export function ServiceIllustration({ kind, title }: ServiceIllustrationProps) {
  return (
    <div
      className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blush via-[#fbf7f4] to-beige p-6"
      aria-label={`${title} service illustration`}
    >
      <div className="pointer-events-none absolute inset-3 border border-gold-soft/55" />
      <div className="pointer-events-none absolute inset-4 border border-hairline/80" />

      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-gold-soft/60 bg-white/80">
        <svg
          viewBox="0 0 80 80"
          className="h-12 w-12 text-rose-accent"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {kind === 'hd' && (
            <>
              <ellipse cx="40" cy="40" rx="18" ry="23" stroke="currentColor" strokeWidth="1.4" />
              <path d="M29 35C32 32 35 32 38 35" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M42 35C45 32 48 32 51 35" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="40" cy="27" r="1.8" fill="#B58946" />
              <path d="M35 49C37.5 51.5 42.5 51.5 45 49" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M62 18L63.5 22L67.5 23.5L63.5 25L62 29L60.5 25L56.5 23.5L60.5 22L62 18Z" stroke="#B58946" strokeWidth="1.1" />
            </>
          )}
          {kind === 'reception' && (
            <>
              <circle cx="40" cy="40" r="24" stroke="#B58946" strokeWidth="1.2" strokeDasharray="2.5 3" />
              <path d="M40 18L43.5 27L53 28L46 34.5L48 44L40 39L32 44L34 34.5L27 28L36.5 27L40 18Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
              <path d="M26 53C31 49.5 49 49.5 54 53" stroke="#B58946" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="40" cy="56" r="2" fill="#B58946" />
            </>
          )}
          {kind === 'mehndi' && (
            <>
              <path d="M40 14C53 22 61 35 61 49C61 59 52 66 40 66C28 66 19 59 19 49C19 35 27 22 40 14Z" stroke="#B58946" strokeWidth="1.3" />
              <path d="M40 24C48 30 53 39 53 48C53 54.5 47 59.5 40 59.5C33 59.5 27 54.5 27 48C27 39 32 30 40 24Z" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="40" cy="44" r="5" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="40" cy="44" r="1.8" fill="#B58946" />
            </>
          )}
          {kind === 'saree' && (
            <>
              <path d="M24 18C32 26 35 44 35 62" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M32 16C40 26 43 44 43 64" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M40 16C48 27 51 45 51 64" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M20 19C35 12 56 22 64 50C56 54 48 56 38 57" stroke="#B58946" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          {kind === 'eye' && (
            <>
              <path d="M12 41C21 29 31 24 40 24C49 24 59 29 68 41C59 52 49 57 40 57C31 57 21 52 12 41Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
              <circle cx="40" cy="40.5" r="8.5" stroke="#B58946" strokeWidth="1.35" />
              <circle cx="40" cy="40.5" r="3.5" fill="currentColor" />
              <circle cx="42.5" cy="38" r="1.2" fill="#FFFFFF" />
              <path d="M66 39L72 35" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </>
          )}
          {kind === 'guest' && (
            <>
              <path d="M40 17C31 24 27 34 27 43C27 51 33 57 40 57C47 57 53 51 53 43C53 34 49 24 40 17Z" stroke="currentColor" strokeWidth="1.35" />
              <path d="M23 39C16 40 11 45 10 52C17 54 24 53 29 49" stroke="#B58946" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M57 39C64 40 69 45 70 52C63 54 56 53 51 49" stroke="#B58946" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="40" cy="39" r="2.8" stroke="currentColor" strokeWidth="1.2" />
            </>
          )}
        </svg>
      </div>

      <p className="relative mt-4 text-center font-serif text-base font-medium tracking-wide text-ink">
        {title}
      </p>
      <p className="relative mt-0.5 text-center text-[11px] tracking-wide text-muted">
        {LABELS[kind]}
      </p>
    </div>
  );
}
