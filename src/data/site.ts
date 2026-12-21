// Single source for business facts. Header, footer, Contact page, schema and llms.txt all read from here,
// so the name, phone, email and addresses stay identical everywhere.

export const SITE_URL = 'https://www.themindfulcamp.com';

/** Every Register / Book now button that has no camp-specific link opens this. */
export const BOOKING_URL = 'https://themindfulcamp-1.classcard.app/en/?view=Grid';

export const site = {
  name: 'The Mindful Camp',
  tagline:
    'The best holiday camps, summer camps and spring break camps in Singapore where children learn and grow playfully.',
  email: 'info@themindfulcamp.com',
  phoneDisplay: '+65 9797 0091',
  phoneE164: '+6597970091',
  whatsappUrl: 'https://wa.me/6597970091',
  googleReviewsUrl: 'https://share.google/McrI8ZBVKz0ODGOoV',
  openingHours: { days: 'Monday - Friday', hours: '9:00 am – 4:30 pm', opens: '09:00', closes: '16:30' },
  ages: { min: 4, max: 14 },
  // TODO(client): confirm profile URLs. The live site footer could not be read from the build environment,
  // so these are best-guess handles and are flagged in CHANGES.md.
  social: [
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/themindfulcamp/' },
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/themindfulcamp/' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/the-mindful-camp/' },
    { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@themindfulcamp' },
  ],
} as const;

export type LocationId = 'swiss-club' | 'dulwich';

export interface Location {
  id: LocationId;
  name: string;
  shortName: string;
  page: string;
  /** Card copy, word for word from the Home page. */
  blurb: string;
  street: string;
  postalCode: string;
  addressLines: string[];
  mapsUrl: string;
  mapsEmbed: string;
  /** Add verified coordinates for LocalBusiness schema when the client confirms them. */
  geo?: { lat: number; lng: number };
}

export const locations: Record<LocationId, Location> = {
  'swiss-club': {
    id: 'swiss-club',
    name: 'Swiss Club Singapore',
    shortName: 'Swiss Club',
    page: '/swiss-club-holiday-camps',
    blurb: 'Set in lush greenery with open studios, perfect for creative and active camps.',
    street: '36 Swiss Club Road',
    postalCode: '288139',
    addressLines: ['36 Swiss Club Road,', 'Singapore 288139'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Swiss+Club+Singapore+36+Swiss+Club+Road+288139',
    mapsEmbed: 'https://www.google.com/maps?q=Swiss+Club+Singapore+36+Swiss+Club+Road+288139&output=embed',
  },
  dulwich: {
    id: 'dulwich',
    name: 'Dulwich College (Singapore)',
    shortName: 'Dulwich College',
    page: '/dulwich-holiday-camps',
    blurb: 'Modern campus with top-notch facilities, perfect for high-energy, hands-on camps',
    street: '71 Bukit Batok West Avenue 8',
    postalCode: '658966',
    addressLines: ['71 Bukit Batok West Avenue 8,', 'Singapore 658966'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dulwich+College+Singapore+71+Bukit+Batok+West+Avenue+8+658966',
    mapsEmbed: 'https://www.google.com/maps?q=Dulwich+College+Singapore+71+Bukit+Batok+West+Avenue+8+658966&output=embed',
  },
};

export const pages = {
  home: '/',
  holidayCamps: '/holiday-camps-singapore',
  resilientChildCamp: '/resilient-child-camp',
  swissClub: '/swiss-club-holiday-camps',
  dulwich: '/dulwich-holiday-camps',
  multiSports: '/multi-sports-camp',
  chinese: '/新加坡儿童夏令营-7月至8月',
  resilientChild: '/resilient-child',
  parentInfo: '/parent-info',
  aboutUs: '/about-us',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms',
} as const;
