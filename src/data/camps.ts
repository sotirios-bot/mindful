// Single source of truth for every camp. The mega menu, camp cards, footer, comparison table,
// JSON-LD (Course + Offer + Event) and llms.txt all read from this file.
//
// To change a price, age range or booking link, edit it here and rebuild.
// To publish fixed camp weeks, add entries to `sessions` (ISO dates): each one becomes an Event in the schema.

import type { LocationId } from './site';
import type { LineIcon } from './icons';
import { BOOKING_URL } from './site';

export interface CampSession {
  /** e.g. "2026-12-07" */
  start: string;
  end: string;
  location: LocationId;
  theme?: string;
  bookingUrl?: string;
}

export interface Camp {
  id: string;
  /** Short name used in menus, footer and tables. */
  name: string;
  /** Title on the Home page card (word for word from the live site). */
  cardTitle: string;
  /** Extra line under the card title, if any (word for word). */
  cardSubtitle?: string;
  group: 'multi-activity' | 'sports';
  /** Where the camp sits in the Camps mega menu. */
  menuGroup: 'age' | 'programme';
  menuBlurb: string;
  menuMeta: string;
  badge?: string;
  icon: LineIcon;
  ages: { min: number; max: number };
  ageLabel: string;
  /** Lowest 5-day fee in SGD. */
  price: number;
  priceFrom: boolean;
  /** Price lines shown on the card (word for word, typos fixed and logged in CHANGES.md). */
  priceLines: string[];
  /** Home page card description (word for word). */
  description: string;
  /** One line for comparison tables and schema. New copy: see CHANGES.md. */
  focus: string;
  locations: LocationId[];
  /** Card buttons on the Home page: label + target, as on the live site. */
  cardLinks: { label: string; href: string }[];
  /** Page + anchor holding the full camp description. */
  href: string;
  bookingUrl: string;
  /** Image keys under src/assets/images (folder/file). Two keys = split card. */
  images: string[];
  imageAlt: string;
  sessions: CampSession[];
}

const SWISS = { label: 'Swiss Club', href: '/swiss-club-holiday-camps' };
const DULWICH = { label: 'Dulwich', href: '/dulwich-holiday-camps' };

export const camps: Camp[] = [
  {
    id: 'camp-river',
    name: 'Camp River',
    cardTitle: 'Camp River',
    group: 'multi-activity',
    menuGroup: 'age',
    menuBlurb: 'Ages 4–6. Theme-based, joyful first-camp experience',
    menuMeta: '$750 / 5 days',
    icon: 'waves',
    ages: { min: 4, max: 6 },
    ageLabel: 'Ages 4 to 6 years old',
    price: 750,
    priceFrom: false,
    priceLines: ['5 days: $750'],
    description:
      'Joyful & Magical, this theme-based camp is where young campers explore, play, and make their first camp friendships.',
    focus: 'Theme-based play, stories, art and first friendships',
    locations: ['swiss-club', 'dulwich'],
    cardLinks: [SWISS, DULWICH],
    href: '/holiday-camps-singapore#camp-river',
    bookingUrl: 'https://themindfulcamp-1.classcard.app/en/course/15741',
    images: ['homepage/homepage_10.jpg'],
    imageAlt: 'Young campers aged 4 to 6 playing together at Camp River in Singapore',
    sessions: [],
  },
  {
    id: 'camp-mountain',
    name: 'Camp Mountain',
    cardTitle: 'Camp Mountain',
    group: 'multi-activity',
    menuGroup: 'age',
    menuBlurb: 'Ages 7–9. New skills and confidence; sleepover option',
    menuMeta: 'from $750',
    icon: 'mountain',
    ages: { min: 7, max: 9 },
    ageLabel: 'Ages 7 to 9 years old',
    price: 750,
    priceFrom: true,
    priceLines: ['5 days: $750', '5 days with sleepover: $780'],
    description:
      'A camp where campers discover new skills, enjoy age-appropriate activities, and build confidence through shared experiences.',
    focus: 'New skills, teamwork and confidence; sleepover option',
    locations: ['swiss-club', 'dulwich'],
    cardLinks: [SWISS, DULWICH],
    href: '/holiday-camps-singapore#camp-mountain',
    bookingUrl: 'https://themindfulcamp-1.classcard.app/en/course/15673',
    images: ['homepage/homepage_11.jpg'],
    imageAlt: 'Camp Mountain campers aged 7 to 9 on an outdoor activity in Singapore',
    sessions: [],
  },
  {
    id: 'camp-falcon',
    name: 'Camp Falcon',
    cardTitle: 'Camp Falcon',
    group: 'multi-activity',
    menuGroup: 'age',
    menuBlurb: 'Ages 10–14. Leadership, independence, peer connection',
    menuMeta: '$750',
    icon: 'bird',
    ages: { min: 10, max: 14 },
    ageLabel: 'Ages 10 to 14 years old',
    price: 750,
    priceFrom: false,
    priceLines: ['5 days: $750'],
    description:
      'Designed for older campers, Camp Falcon focused on leadership, independence, and meaningful peer connections.',
    focus: 'Leadership, independence and peer connection',
    locations: ['swiss-club', 'dulwich'],
    cardLinks: [SWISS, DULWICH],
    href: '/holiday-camps-singapore#camp-falcon',
    bookingUrl: 'https://themindfulcamp-1.classcard.app/en/course/43076',
    images: ['homepage/homepage_12.png'],
    imageAlt: 'Camp Falcon pre-teens in Halloween dress-up at a Singapore holiday camp',
    sessions: [],
  },
  {
    id: 'adventure-overnight',
    name: 'Adventure & Overnight',
    cardTitle: 'Adventure & Overnight Camps',
    group: 'multi-activity',
    menuGroup: 'age',
    menuBlurb: 'Girls Camp, Sleepover, 3D2N Adventure',
    menuMeta: 'from $780',
    icon: 'tent',
    ages: { min: 8, max: 12 },
    ageLabel: 'Ages 8 to 12 years old',
    price: 780,
    priceFrom: true,
    priceLines: ['5 days: From $780'],
    description:
      'Explore our seasonal Girls Camp, Sleepover Camp, and 3D2N Adventure Camp - designed to support deeper peer connections, independence, and a sense of adventure for older campers aged 7-14.',
    focus: 'Girls Camp, Sleepover and 3D2N Adventure: independence and adventure',
    locations: ['swiss-club'],
    cardLinks: [SWISS],
    href: '/holiday-camps-singapore#adventure-overnight',
    bookingUrl: BOOKING_URL,
    images: ['homepage/homepage_14.png'],
    imageAlt: 'Girls at an overnight adventure camp in Singapore',
    sessions: [],
  },
  {
    id: 'mindful-academy',
    name: 'Mindful Academy',
    cardTitle: 'Mindful Academy',
    group: 'multi-activity',
    menuGroup: 'programme',
    menuBlurb: 'Math/Chinese mornings + camp afternoons',
    menuMeta: 'from $880',
    icon: 'book-open',
    ages: { min: 8, max: 12 },
    ageLabel: 'Ages 8 to 12 years old',
    price: 880,
    priceFrom: true,
    priceLines: ['5 days: From $880'],
    description:
      'A balanced holiday programme combining focused academic learning (Math/Chinese) in the morning with fun camp experiences in the afternoon.',
    focus: 'Math or Chinese lessons in the morning, camp in the afternoon',
    locations: ['swiss-club'],
    cardLinks: [SWISS],
    href: '/swiss-club-holiday-camps#mindful-academy',
    bookingUrl: BOOKING_URL,
    images: ['homepage/homepage_15.jpg'],
    imageAlt: 'Children learning together at Mindful Academy holiday programme in Singapore',
    sessions: [],
  },
  {
    id: 'resilient-child-camp',
    name: 'Resilient Child Camp',
    cardTitle: 'Resilient Child Camp',
    group: 'multi-activity',
    menuGroup: 'programme',
    menuBlurb: 'Social-emotional learning, ages 7–12',
    menuMeta: '$750',
    icon: 'heart-handshake',
    ages: { min: 7, max: 12 },
    ageLabel: 'Ages 7 to 12 years old',
    price: 750,
    priceFrom: false,
    priceLines: ['5 days: $750'],
    description:
      'A social-emotional learning camp that helps children build emotional awareness, resilience, and healthy relationships.',
    focus: 'Social-emotional learning: awareness, resilience, relationships',
    locations: ['swiss-club'],
    cardLinks: [{ label: 'Swiss Club', href: '/resilient-child-camp' }],
    href: '/resilient-child-camp',
    bookingUrl: 'https://themindfulcamp-1.classcard.app/en/course/30297',
    images: ['homepage/homepage_13.png'],
    imageAlt: 'Children at The Resilient Child social-emotional learning camp in Singapore',
    sessions: [],
  },
  {
    id: 'football',
    name: 'Football Adventure Camp',
    cardTitle: 'Foundation Football x The Mindful Camp',
    group: 'sports',
    menuGroup: 'programme',
    menuBlurb: 'Football mornings + camp afternoons',
    menuMeta: '$880',
    badge: 'New',
    icon: 'football',
    ages: { min: 5, max: 12 },
    ageLabel: 'Ages 5 to 12 years old',
    price: 880,
    priceFrom: false,
    priceLines: ['5 days: $880'],
    description:
      'In partnership with Foundation Football Club, enjoy a fun football morning followed by camp activities in the afternoon.',
    focus: 'Football coaching mornings with Foundation Football Club, camp afternoons',
    locations: ['swiss-club'],
    cardLinks: [{ label: 'Swiss Club', href: '/multi-sports-camp' }],
    href: '/multi-sports-camp#football',
    bookingUrl: 'https://themindfulcamp-1.classcard.app/en/course/20565',
    images: ['homepage/homepage_16.jpg'],
    imageAlt: 'Kids in costume on the football pitch at a Singapore football holiday camp',
    sessions: [],
  },
  {
    id: 'olympia',
    name: 'Camp Olympia',
    cardTitle: 'Olympia',
    cardSubtitle: '(Swimming + Tennis) x The Mindful Camp',
    group: 'sports',
    menuGroup: 'programme',
    menuBlurb: 'Swim + tennis, ages 10–12',
    menuMeta: '$960',
    icon: 'trophy',
    ages: { min: 10, max: 12 },
    ageLabel: 'Ages 10 to 12 years old',
    price: 960,
    priceFrom: false,
    priceLines: ['5 days: $960'],
    description:
      'In partnership with Aquaducks & 40XV, enjoy daily morning swimming and tennis and an afternoon of camp fun!',
    focus: 'Swimming and tennis mornings with Aquaducks and 40XV, camp afternoons',
    locations: ['swiss-club'],
    cardLinks: [{ label: 'Swiss Club', href: '/multi-sports-camp#olympia' }],
    href: '/multi-sports-camp#olympia',
    bookingUrl: BOOKING_URL,
    images: ['homepage/homepage_17.png', 'homepage/homepage_18.png'],
    imageAlt: 'Camp Olympia: children swimming and playing tennis at a Singapore sports camp',
    sessions: [],
  },
  {
    id: 'swim',
    name: 'Swim Camp',
    cardTitle: 'Swim Camp x The Mindful Camp',
    group: 'sports',
    menuGroup: 'programme',
    menuBlurb: 'Competitive swim skills, ages 7–14',
    menuMeta: '$880',
    icon: 'medal',
    ages: { min: 7, max: 14 },
    ageLabel: 'Ages 7 to 14 years old',
    price: 880,
    priceFrom: false,
    priceLines: ['5 days: $880'],
    description:
      'For swimmers to upgrade all aspects of competitive swimming through skills acquisition, mindset, and dry land training',
    focus: 'Competitive swimming technique, mindset and dry-land training',
    locations: ['dulwich'],
    cardLinks: [DULWICH, { label: 'Swiss Club', href: '/multi-sports-camp' }],
    href: '/multi-sports-camp#swim',
    bookingUrl: BOOKING_URL,
    images: ['homepage/homepage_19.jpg'],
    imageAlt: 'Young swimmers training in the pool at a Singapore swim camp',
    sessions: [],
  },
];

export const campById = (id: string) => {
  const c = camps.find((c) => c.id === id);
  if (!c) throw new Error(`Unknown camp: ${id}`);
  return c;
};

export const formatSGD = (n: number) => `$${n.toLocaleString('en-SG')}`;
export const lowestPrice = Math.min(...camps.map((c) => c.price));
