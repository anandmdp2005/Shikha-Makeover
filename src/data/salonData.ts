export const SALON_INFO = {
  name: 'SHIKHA MAKEOVER',
  brandTitle: 'Shikha Makeover',
  subtitle: 'Beautiful Makeup for Your Special Moments.',
  category: 'Makeup Salon',
  addressShort: 'Dhamdaha Chowk, Rod, Near Hanuman Mandir, Banmankhi, Bihar 854205.',
  addressFull: 'Dhamdaha Chowk, Rod, Near Hanuman Mandir, Banmankhi, Bihar 854205, India.',
  whatsappDisplay: '+91 8809821994',
  whatsappDigits: '918809821994',
  googleRating: '5.0',
  googleReviewCount: 20,
  googleMapsUrl: 'https://maps.app.goo.gl/JsBvyFdMamHwLocH9',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Dhamdaha%20Chowk%20Hanuman%20Mandir%20Banmankhi%20Bihar%20854205&t=&z=15&ie=UTF8&iwloc=&output=embed',
  generalWhatsappUrl:
    'https://wa.me/918809821994?text=Hi%2C%20I%20want%20to%20know%20about%20your%20makeup%20services.',
};

export function buildServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hi, I want to book ${serviceName} at Shikha Makeover. Please share availability and details.`;
  return `https://wa.me/${SALON_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export type ServiceCategory = 'all' | 'bridal' | 'party' | 'styling';

export interface SalonService {
  id: number;
  name: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  image?: string;
  imageAlt?: string;
  illustrationKey?: 'hd' | 'reception' | 'mehndi' | 'saree' | 'eye' | 'guest';
}

export const PHOTOS = {
  bridal: '/src/assets/images/pro_bridal_single.jpg',
  party: '/src/assets/images/pro_party_makeup_1798380785684.jpg',
  engagement: '/src/assets/images/pro_engagement_makeup_1798380785802.jpg',
  natural: '/src/assets/images/pro_natural_makeup_1798380786537.jpg',
  hairstyling: '/src/assets/images/pro_hairstyling_gajra_1798380786511.jpg',
  haldi: '/src/assets/images/pro_haldi_traditional_1798380787286.jpg',
};

export const SALON_SERVICES: SalonService[] = [
  {
    id: 1,
    name: 'Bridal Makeup',
    category: 'bridal',
    categoryLabel: 'Wedding',
    description:
      'Complete traditional bridal look with long-lasting base, balanced eye makeup, bindi, and neat saree or lehenga setting.',
    image: PHOTOS.bridal,
    imageAlt: 'Traditional Indian bridal makeup with red silk saree and jasmine gajra in a local salon',
  },
  {
    id: 2,
    name: 'HD Makeup',
    category: 'bridal',
    categoryLabel: 'Wedding & Events',
    description:
      'Smooth, skin-like high-definition finish that feels comfortable in person and looks natural in wedding photography.',
    illustrationKey: 'hd',
  },
  {
    id: 3,
    name: 'Party Makeup',
    category: 'party',
    categoryLabel: 'Celebrations',
    description:
      'Fresh, graceful makeup suited for family functions, birthdays, festivals, and evening gatherings.',
    image: PHOTOS.party,
    imageAlt: 'Simple Indian party makeup with soft pink georgette saree inside a salon',
  },
  {
    id: 4,
    name: 'Engagement Makeup',
    category: 'bridal',
    categoryLabel: 'Pre-Wedding',
    description:
      'Soft pink and warm dewy tones paired with gentle hairstyling for a bright, photogenic engagement look.',
    image: PHOTOS.engagement,
    imageAlt: 'Soft engagement makeup look with peach embroidered lehenga in natural light',
  },
  {
    id: 5,
    name: 'Reception Makeup',
    category: 'bridal',
    categoryLabel: 'Wedding',
    description:
      'Polished evening finish designed to complement silk sarees, gowns, or heavy reception outfits.',
    illustrationKey: 'reception',
  },
  {
    id: 6,
    name: 'Haldi Makeup',
    category: 'bridal',
    categoryLabel: 'Pre-Wedding',
    description:
      'Light, glowing, sweat-resistant daytime makeup that keeps you looking fresh throughout the Haldi ceremony.',
    image: PHOTOS.haldi,
    imageAlt: 'Fresh daytime Haldi ceremony makeup with mustard yellow silk saree',
  },
  {
    id: 7,
    name: 'Mehndi Makeup',
    category: 'bridal',
    categoryLabel: 'Pre-Wedding',
    description:
      'Cheerful, easy-to-wear festive makeup with soft eye definition and subtle lip color for Mehndi functions.',
    illustrationKey: 'mehndi',
  },
  {
    id: 8,
    name: 'Natural Makeup',
    category: 'party',
    categoryLabel: 'Everyday',
    description:
      'Minimal no-heavy-layer makeup that highlights your natural features with sheer coverage, kajal, and soft lips.',
    image: PHOTOS.natural,
    imageAlt: 'Natural everyday Indian makeup portrait in a cream cotton kurta',
  },
  {
    id: 9,
    name: 'Hairstyling',
    category: 'styling',
    categoryLabel: 'Hair',
    description:
      'Traditional low buns with fresh gajra, braids, soft curls, and half-up hairstyles tailored to your outfit.',
    image: PHOTOS.hairstyling,
    imageAlt: 'Traditional Indian low bun hairstyle with fresh white jasmine gajra flowers',
  },
  {
    id: 10,
    name: 'Saree Draping',
    category: 'styling',
    categoryLabel: 'Draping',
    description:
      'Neat, secure pleating and pallu draping for Banarasi, silk, georgette, and bridal sarees so you move with ease.',
    illustrationKey: 'saree',
  },
  {
    id: 11,
    name: 'Eye Makeup',
    category: 'styling',
    categoryLabel: 'Specialty',
    description:
      'Clean eyeliner, kohl, soft shimmer, and natural lash definition matched to your attire and occasion.',
    illustrationKey: 'eye',
  },
  {
    id: 12,
    name: 'Guest Makeup',
    category: 'party',
    categoryLabel: 'Family & Guests',
    description:
      'Quick, tidy, and flattering makeup for mothers, sisters, bridesmaids, and wedding guests attending together.',
    illustrationKey: 'guest',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  styleTag: string;
  image: string;
  alt: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bridal-look',
    title: 'Indian Bridal Makeup',
    styleTag: 'Bridal',
    image: PHOTOS.bridal,
    alt: 'Indian bride in red and gold silk saree with natural bridal makeup inside salon',
    caption: 'Classic red silk bridal look with soft kohl eyes and jasmine flowers.',
  },
  {
    id: 'party-look',
    title: 'Simple Party Makeup',
    styleTag: 'Party',
    image: PHOTOS.party,
    alt: 'Indian woman in soft pastel pink saree with simple party makeup',
    caption: 'Balanced rosy tones suited for evening dinners and family celebrations.',
  },
  {
    id: 'natural-look',
    title: 'Natural Makeup',
    styleTag: 'Everyday',
    image: PHOTOS.natural,
    alt: 'Smiling Indian woman wearing minimal natural everyday makeup in beige kurta',
    caption: 'Skin-first minimal finish for daytime visits and small gatherings.',
  },
  {
    id: 'engagement-look',
    title: 'Engagement Makeup',
    styleTag: 'Engagement',
    image: PHOTOS.engagement,
    alt: 'Young Indian woman in peach embroidered lehenga with soft pink engagement makeup',
    caption: 'Warm peach and blush tones paired with softly pinned waves.',
  },
  {
    id: 'hairstyling-look',
    title: 'Hairstyling',
    styleTag: 'Hair',
    image: PHOTOS.hairstyling,
    alt: 'Smooth low bun bridal juda hairstyle decorated with fresh jasmine gajra',
    caption: 'Neat low bun adorned with fresh white gajra and golden hairpins.',
  },
  {
    id: 'traditional-look',
    title: 'Traditional Indian Makeup',
    styleTag: 'Ceremony',
    image: PHOTOS.haldi,
    alt: 'Smiling Indian woman in mustard yellow silk saree with simple traditional makeup',
    caption: 'Fresh, comfortable look for Haldi, Mehndi, and festive puja mornings.',
  },
];
