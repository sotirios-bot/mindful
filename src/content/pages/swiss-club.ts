// Camps at Swiss Club. Body copy word for word from content/page_04_swiss-club-holiday-camps.md unless marked NEW.
import { BOOKING_URL, locations, pages } from '../../data/site';
import type { CampBlock } from '../shared';

const S = 'swiss-club-holiday-camps/';
const H = 'homepage/';
const loc = locations['swiss-club'];
const sw: CampBlock['locationIds'] = ['swiss-club'];

const camps: CampBlock[] = [
  {
    id: 'camp-river',
    title: 'Camp River',
    ages: 'Ages 4 - 6',
    image: `${S}swiss-club_3.jpg`,
    imageAlt: 'Young campers lining up to play a beanbag toss game',
    body: ['Camp River is a gentle and magical introduction to camp life. Each week revolves around a new theme - such as Space or Around the World - inviting young campers to learn through hands-on play, stories, art, and movement. With caring facilitators and predictable routines, children feel safe to explore, express themselves, and form new friendships, all while having a week filled with laughter and wonder.'],
    locationIds: sw,
    bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/15741',
  },
  {
    id: 'camp-mountain',
    title: 'Camp Mountain',
    ages: 'Ages 7-9',
    image: `${S}swiss-club_4.png`,
    imageAlt: 'Two girls hugging and making peace signs at camp',
    body: ['Camp Mountain is where curiosity grows and confidence takes shape. Designed for children in the in-between years, this camp introduces more structured challenges while still honouring play and imagination. Campers engage in activities matched to their developing skills and interests, learning to cooperate, problem-solve, and build deeper peer connections - while discovering what they are capable of.', 'Our most popular camp!'],
    locationIds: sw,
    bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/15673',
  },
  {
    id: 'camp-falcon',
    title: 'Camp Falcon',
    ages: 'Ages 10-14',
    image: `${H}homepage_12.png`,
    imageAlt: 'Camp Falcon campers working together on a group challenge',
    body: ['Camp Falcon is designed for pre-teens and early teens who are ready for greater responsibility and challenge. Campers take part in activities that encourage leadership, initiative, and collaboration, while learning to navigate group dynamics and build authentic friendships. With increasing choice and independence, campers develop confidence, self-awareness, and a stronger sense of responsibility - skills that support them well beyond camp.'],
    locationIds: sw,
    bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/43076',
  },
  {
    id: 'resilient-child-camp',
    title: 'Resilient Child Camp',
    ages: 'Ages 7-12',
    image: `${H}homepage_13.png`,
    imageAlt: 'Resilient Child campers smiling together outdoors',
    body: [
      'The Resilient Child Camp integrates Social-Emotional Learning (SEL) with the rhythm of a camp day. Mornings focus on one core SEL competency per season - such as Self-Awareness, Self-Management, Social Awareness, Relationship Skills, or Responsible Decision-Making.',
      'Afternoons shift into camp mode, where children participate in games, creative activities, and group challenges. These experiences provide natural opportunities to practise the skills introduced in the morning, helping children apply emotional awareness and regulation in real social settings.',
    ],
    locationIds: sw,
    bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/30297',
    packs: [{ label: 'About the Resilient Child Camp', href: pages.resilientChildCamp }],
  },
  {
    id: 'mindful-academy',
    title: 'Mindful Academy',
    ages: 'Ages 7-12',
    image: `${H}homepage_15.jpg`,
    imageAlt: 'Campers concentrating on a lesson at Mindful Academy',
    body: [
      'Mindful Academy is designed for families seeking both enrichment and enjoyment during the holidays. In partnership with experienced educators and industry specialists, campers engage in Mathematics or Chinese lessons during the first part of the day - building confidence and closing learning gaps.',
      'Afternoons transition into camp activities, allowing children to recharge, socialise, and engage in play. This structure supports learning without sacrificing the benefits of a camp environment.',
    ],
    locationIds: sw,
    bookUrl: BOOKING_URL,
  },
  {
    id: 'multi-sports',
    title: 'Multi Sports Camp',
    ages: 'Ages 5-12',
    image: `${S}swiss-club_5.png`,
    imageAlt: 'Two boys dribbling footballs on the pitch at Swiss Club',
    body: ['Get ready for the ultimate hybrid camp experience that your child will love! These camps offer a morning of sports with a choice between Foundation football (soccer) or Camp Olympia (swimming & tennis), followed by an afternoon packed with exciting and engaging mindful activities that will keep your child fully occupied and entertained.'],
    locationIds: sw,
    bookUrl: BOOKING_URL,
    packs: [{ label: 'More about sports camps', href: pages.multiSports }],
  },
  {
    id: 'girls-camp',
    title: 'Girls Camp',
    ages: 'Ages 8 - 12',
    image: `${H}homepage_14.png`,
    imageAlt: 'Girls Camp campers laughing together',
    body: ['Girls Camp is a supportive and encouraging space where girls learn to take healthy risks, form authentic relationships, and grow in confidence. Through shared activities and challenges, campers are supported to try new things, work through problems together, and build strong peer connections. The camp is facilitated by skilled facilitators who guide, support, and create a safe environment where girls feel comfortable being themselves - making it a firm favourite among our campers. (Sleepover Thursday)'],
    locationIds: sw,
    bookUrl: BOOKING_URL,
  },
  {
    id: 'sleepover',
    title: 'Sleepover Camp Mountain',
    ages: 'Ages 8 - 12',
    image: `${S}swiss-club_6.png`,
    imageAlt: 'Campers peeking out of a tent during the sleepover camp',
    body: ['Sleepover Camp offers children the opportunity to experience independence in a safe and structured environment. Beyond daytime camp activities, overnight stay (on Thursday night) introduces routines such as shared meals, evening wind-down activities, and group responsibilities. These experiences help campers practise self-management, adaptability, and social skills, while strengthening friendships through shared experiences outside the typical day camp setting.'],
    locationIds: sw,
    bookUrl: BOOKING_URL,
  },
];

export const swissClub = {
  // NEW
  meta: {
    title: 'Holiday Camps at Swiss Club Singapore (Ages 4–12)',
    description:
      'Holiday camps at Swiss Club, Bukit Timah, for ages 4–12: Camp River, Mountain, Falcon, Resilient Child, Mindful Academy, sports and Girls Camp. From $750.',
  },
  crumbs: { home: 'Home', page: 'Swiss Club' },
  ogImageAlt: 'Campers climbing a big tree at Swiss Club',
  hero: {
    image: `${S}swiss-club_1.jpg`,
    imageAlt: 'Four campers sitting in the branches of a big tree at Swiss Club',
    title: 'Camps at',
    titleLine2: 'Swiss Club',
    lead: ['Best Holiday Camp for 4 to 12 years old'],
    primary: { label: 'Register now', href: BOOKING_URL },
    secondary: { label: 'View our camps', href: '#camps' },
  },
  // NEW
  answer: {
    text: 'The Mindful Camp at Swiss Club runs 5-day holiday camps for children aged 4–12 at 36 Swiss Club Road, Singapore 288139. Camps run Monday to Friday, 9:00 am – 4:30 pm, from $750 for a full-day week, with a half-day option for Camp River and optional transport.',
    facts: [
      { label: 'Address', value: `${loc.street}, Singapore ${loc.postalCode}` },
      { label: 'Days', value: 'Monday to Friday' },
      { label: 'Hours', value: '9:00 AM to 4:30 PM' },
      { label: 'Fees', value: 'from: $750 (full day)' },
      { label: 'Half day', value: 'River only (ages 4–6) - email us' },
      { label: 'Transport', value: 'Available for booking' },
    ],
  },
  welcome: {
    title: 'Welcome to an unforgettable camp experience!',
    details: [
      { term: 'Days', value: 'Monday to Friday' },
      { term: 'Hours', value: '9:00 AM to 4:30 PM' },
      { term: 'Fees', value: 'from: $750 (full day)' },
    ],
    halfDay: { before: '*half-day option (applicable for River only - ', link: 'email us!', after: ')' },
    transport: { before: '*Transportation is available for booking. ', link: 'See transport details' },
    lead: 'More than just a holiday camp, this is a unique experience where your child will learn essential life skills while creating unforgettable memories!',
    maps: 'Open in Google Maps',
    funFactAlt: 'Fun fact: we have served over 1000+ happy campers in 2024!',
  },
  camps: {
    title: 'Our Holiday Camps',
    intro: 'The most fun and engaging holiday camp in Singapore!',
    items: camps,
    seeAll: { before: 'See dates and fees for every camp on our ', link: 'Holiday Camps', after: ' page.' },
  },
  schedule: { title: 'Sample Camp Structure', caption: 'Sample camp week at Swiss Club' },
  pillars: { title: 'A space for growth, connections', line2: 'and play all year round', eyebrow: 'Core Pillars' },
  themes: { title: 'Our Camp Themes' },
  gallery: { heading: 'Camp moments at Swiss Club', title: 'Swiss Club camp photos' },
};

export type SwissClubContent = typeof swissClub;
