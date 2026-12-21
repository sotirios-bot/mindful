// Header mega menu, mobile drawer and footer link lists. Camp items come from camps.ts.
import { camps, type Camp } from './camps';
import { BOOKING_URL, site, locations, pages } from './site';
import type { LineIcon } from './icons';

export interface MenuItem {
  title: string;
  description?: string;
  href: string;
  icon: LineIcon;
  badge?: string;
  highlight?: boolean;
  external?: boolean;
}
export interface MenuGroup {
  label: string;
  items: MenuItem[];
}
export interface MenuStrip {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
  external?: boolean;
}
export interface MegaMenu {
  id: string;
  label: string;
  /** Wide two-column panel or a narrow single-column one. */
  groups: MenuGroup[];
  strip?: MenuStrip;
}
export interface PlainLink {
  id: string;
  label: string;
  href: string;
  lang?: string;
}
export type NavEntry = MegaMenu | PlainLink;
export const isMega = (e: NavEntry): e is MegaMenu => 'groups' in e;

const campItem = (c: Camp): MenuItem => ({
  title: c.name,
  description: `${c.menuBlurb} · ${c.menuMeta}`,
  href: c.href,
  icon: c.icon,
  badge: c.badge,
  highlight: Boolean(c.badge),
});

const byAge = camps.filter((c) => c.menuGroup === 'age');
const programmeOrder = ['football', 'olympia', 'swim', 'mindful-academy', 'resilient-child-camp'];
const programmes = programmeOrder.map((id) => camps.find((c) => c.id === id)!);

export const mainNav: NavEntry[] = [
  {
    id: 'camps',
    label: 'Camps',
    groups: [
      { label: 'By age', items: byAge.map(campItem) },
      { label: 'Programmes', items: programmes.map(campItem) },
    ],
    strip: {
      title: 'Oct–Dec holiday camps',
      text: 'See all dates and camp packs',
      linkLabel: 'View holiday camps',
      href: pages.holidayCamps,
    },
  },
  {
    id: 'locations',
    label: 'Locations',
    groups: [
      {
        label: 'Locations',
        items: [
          { title: locations['swiss-club'].shortName, description: 'Lush greenery, open studios', href: pages.swissClub, icon: 'leaf' },
          { title: locations.dulwich.name, description: 'Modern campus, top facilities', href: pages.dulwich, icon: 'map-pin' },
        ],
      },
      {
        label: 'Plan your visit',
        items: [
          { title: 'Transport & shuttle', description: 'MaxiCab pickup', href: `${pages.parentInfo}#transport`, icon: 'bus' },
          { title: 'Campsite map', description: 'Both campuses on the map', href: `${pages.contact}#location`, icon: 'map' },
        ],
      },
    ],
  },
  {
    id: 'sel',
    label: 'SEL Program',
    groups: [
      {
        label: 'Social-emotional learning',
        items: [
          { title: 'Resilient Child Program', description: '10-session SEL programme', href: pages.resilientChild, icon: 'brain' },
          { title: 'Resilient Child Camp', description: '5-day SEL holiday camp, ages 7–12', href: pages.resilientChildCamp, icon: 'heart-handshake' },
          { title: 'What is SEL?', description: 'Why social-emotional learning matters', href: `${pages.resilientChild}#what-is-sel`, icon: 'info' },
        ],
      },
    ],
    strip: {
      title: 'Upcoming intake 2026',
      text: '10 sessions for $750',
      linkLabel: 'See the intake',
      href: `${pages.resilientChild}#intake`,
    },
  },
  {
    id: 'parents',
    label: 'Parents',
    groups: [
      {
        label: 'Parent info',
        items: [
          { title: 'Parent Info', description: 'Everything you need before camp', href: pages.parentInfo, icon: 'info' },
          { title: 'Rates', description: '5-day camps and multi-sport fees', href: `${pages.parentInfo}#rates`, icon: 'wallet' },
          { title: 'Transport', description: 'MaxiCab shuttle and home pickup', href: `${pages.parentInfo}#transport`, icon: 'bus' },
          { title: 'Lunch & dietary needs', description: 'Daily lunch, two snacks, special diets', href: `${pages.parentInfo}#lunch`, icon: 'utensils' },
          { title: 'FAQ', description: 'Quick answers for parents', href: `${pages.parentInfo}#faq`, icon: 'circle-help' },
          { title: 'Reviews', description: 'What parents and campers say', href: `${pages.parentInfo}#reviews`, icon: 'star' },
        ],
      },
    ],
    strip: {
      title: 'Questions?',
      text: `WhatsApp us on ${site.phoneDisplay}`,
      linkLabel: 'WhatsApp us',
      href: site.whatsappUrl,
      external: true,
    },
  },
  {
    id: 'about',
    label: 'About',
    groups: [
      {
        label: 'About us',
        items: [
          { title: 'Our story', description: 'From playgroup to holiday camp', href: `${pages.aboutUs}#story`, icon: 'sparkles' },
          { title: 'Our team', description: 'Meet The Mindful Family', href: `${pages.aboutUs}#team`, icon: 'users' },
          { title: 'Join us', description: 'Work with us at camp', href: `${pages.aboutUs}#join-us`, icon: 'briefcase' },
          { title: 'CSR', description: 'Cambodia Project, Sponsor-An-Iftar', href: `${pages.aboutUs}#csr`, icon: 'globe' },
          { title: 'Partners', description: 'Our valued partners', href: `${pages.aboutUs}#partners`, icon: 'handshake' },
        ],
      },
    ],
  },
  { id: 'chinese', label: '夏令营', href: pages.chinese, lang: 'zh-Hans' },
  { id: 'contact', label: 'Contact', href: pages.contact },
];

export const registerCta = { label: 'Register now', href: BOOKING_URL };

const campLink = (id: string, label?: string) => {
  const c = camps.find((c) => c.id === id)!;
  return { label: label ?? c.name, href: c.href };
};

export const footerColumns: { title: string; links: { label: string; href: string; lang?: string }[] }[] = [
  {
    title: 'Camps',
    links: [
      { label: 'Holiday Camps (Oct–Dec)', href: pages.holidayCamps },
      campLink('camp-river'),
      campLink('camp-mountain'),
      campLink('camp-falcon'),
      campLink('adventure-overnight'),
      campLink('mindful-academy'),
      campLink('resilient-child-camp'),
    ],
  },
  {
    title: 'Sports camps',
    links: [
      { label: 'Multi-Sports Camps', href: pages.multiSports },
      campLink('football'),
      campLink('olympia'),
      campLink('swim'),
    ],
  },
  {
    title: 'Locations & parents',
    links: [
      { label: 'Swiss Club Camps', href: pages.swissClub },
      { label: 'Dulwich College Camps', href: pages.dulwich },
      { label: 'Parent Info', href: pages.parentInfo },
      { label: 'Rates', href: `${pages.parentInfo}#rates` },
      { label: 'Transport', href: `${pages.parentInfo}#transport` },
      { label: 'Lunch', href: `${pages.parentInfo}#lunch` },
      { label: 'FAQ', href: `${pages.parentInfo}#faq` },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: pages.aboutUs },
      { label: 'Our Team', href: `${pages.aboutUs}#team` },
      { label: 'Join Us', href: `${pages.aboutUs}#join-us` },
      { label: 'CSR', href: `${pages.aboutUs}#csr` },
      { label: 'Partners', href: `${pages.aboutUs}#partners` },
      { label: 'Contact', href: pages.contact },
      { label: '夏令营 (Chinese)', href: pages.chinese, lang: 'zh-Hans' },
    ],
  },
];
