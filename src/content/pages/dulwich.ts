// Camps at Dulwich College (Singapore). Body copy word for word from content/page_05_dulwich-holiday-camps.md unless marked NEW.
import { BOOKING_URL, locations, pages } from '../../data/site';
import { scheduleEn, type CampBlock, type Schedule } from '../shared';

const D = 'dulwich-holiday-camps/';
const loc = locations.dulwich;
const dw: CampBlock['locationIds'] = ['dulwich'];

const camps: CampBlock[] = [
  {
    id: 'camp-river',
    title: 'Camp River',
    ages: 'Ages 4 - 6',
    image: `${D}dulwich_2.jpg`,
    imageAlt: 'A young camper in a sack race at Dulwich College',
    body: ['Camp River is a gentle and magical introduction to camp life. Each week revolves around a new theme - such as Space or Around the World - inviting young campers to learn through hands-on play, stories, art, and movement. With caring facilitators and predictable routines, children feel safe to explore, express themselves, and form new friendships, all while having a week filled with laughter and wonder.'],
    after: ['5 days: $750', '*half day option available'],
    zh: ['多元活动营 – 河流营', '4至6岁', '五天课程：750新元'],
    locationIds: dw,
    bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/30947',
  },
  {
    id: 'camp-mountain',
    title: 'Camp Mountain',
    ages: 'Ages 7-9',
    image: 'swiss-club-holiday-camps/swiss-club_1.jpg',
    imageAlt: 'Campers sitting in the branches of a big tree',
    body: ['Camp Mountain is where curiosity grows and confidence takes shape. Designed for children in the in-between years, this camp introduces more structured challenges while still honouring play and imagination. Campers engage in activities matched to their developing skills and interests, learning to cooperate, problem-solve, and build deeper peer connections - while discovering what they are capable of.', 'Our most popular camp!'],
    after: ['5 days: from $750'],
    zh: ['多元活动营', '高山营 7至9岁', '五天课程：750新元起'],
    locationIds: dw,
    bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/28714',
  },
  {
    id: 'camp-falcon',
    title: 'Camp Falcon',
    ages: 'Ages 10-14',
    image: 'homepage/homepage_12.png',
    imageAlt: 'Camp Falcon campers working together on a group challenge',
    body: ['Camp Falcon is designed for pre-teens and early teens who are ready for greater responsibility and challenge. Campers take part in activities that encourage leadership, initiative, and collaboration, while learning to navigate group dynamics and build authentic friendships. With increasing choice and independence, campers develop confidence, self-awareness, and a stronger sense of responsibility - skills that support them well beyond camp.'],
    after: ['5 days: from $750'],
    zh: ['多元活动营', '猎鹰营10至14岁', '五天课程：750新元起'],
    locationIds: dw,
    bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/15746',
  },
  {
    id: 'english-thru-drama',
    title: 'English Thru Drama',
    ages: 'Ages 7 to 12 · for non-native speakers',
    image: `${D}dulwich_3.jpg`,
    imageAlt: 'Campers in costumes performing in the drama showcase',
    body: ['A dynamic, immersive programme where language learning comes alive through the power of theatre. Using engaging techniques like role-play and improvisation, campers actively build English fluency, vocabulary, and grammar. This fun, low-pressure environment boosts confidence in self-expression and public speaking. Campers collaborate on a final performance, fostering teamwork and allowing their skills to flourish on stage.'],
    after: ['5 days: $780'],
    zh: ['多元活动营', '高山营 7至9岁', '五天课程：780新元起'],
    locationIds: dw,
    bookUrl: BOOKING_URL,
  },
  {
    id: 'football',
    title: 'Football Camp',
    ages: 'Ages 7-14',
    image: `${D}dulwich_4.png`,
    imageAlt: 'Boys playing a football match on the Dulwich College pitch',
    body: ["Football Camp is a fun programme designed to elevate a player's game. Led by experienced coaches, the camp focuses on mastering fundamental techniques, including ball control, passing, and defensive positioning, through daily drills and match play. This challenging and encouraging setting is perfect for aspiring footballers."],
    after: ['Half Day 5 days: $500', 'Full Day (Football xTMC): $880'],
    zh: ['多元活动营', '高山营 7至12岁', '五天课程：880新元起'],
    locationIds: dw,
    bookUrl: BOOKING_URL,
  },
  {
    id: 'swim',
    title: 'Swim Camp',
    ages: 'Ages 8-14',
    image: `${D}dulwich_5.jpg`,
    imageAlt: 'Young swimmers holding the pool edge during a swim camp drill',
    body: ['It’s designed for young swimmers aged (8-14y.o.) with the philosophy of teaching skills acquisition, mindset, and development in all four competitive strokes. Daily activities with two water sessions are structured to improve stroke technique, mental skills, and race strategies.'],
    locationIds: dw,
    status: 'Coming soon',
    bookUrl: BOOKING_URL,
    bookLabel: 'Register now',
    packs: [{ label: 'More about sports camps', href: `${pages.multiSports}#swim` }],
  },
];

const themes: { label: string; title: string; text: string; images: { src: string; alt: string }[]; link: { label: string; href: string } }[] = [
  {
    label: 'Camp River (4 to 6 years old)',
    title: 'Thematic Learning Programme',
    text: 'Spark curiosity and creativity through fun, hands-on learning. Each week explores a new topic such as space, continents or animals, blending educational discovery with exciting camp activities. It’s the perfect way to keep young minds active, engaged and having fun.',
    images: [{ src: `${D}dulwich_7.png`, alt: 'A camper stacking cups with a facilitator' }],
    link: { label: 'Camp pack', href: 'https://drive.google.com/drive/folders/1Z3h6g_v6JOPYb56G22pM5qV6yFsUMY0O' },
  },
  {
    label: 'Camp Mountain / Falcon (7 to 14 years old)',
    title: 'Connections or Lifeskills',
    text: 'Helping kids thrive in the real world. Through teamwork, outdoor adventures, daily responsibilities, and creative projects like mini businesses, campers develop confidence, independence, and real-world know-how.',
    images: [{ src: `${D}dulwich_8.jpg`, alt: 'A camper climbing the monkey bars' }],
    link: { label: 'Camp pack', href: 'https://drive.google.com/drive/folders/1Z3h6g_v6JOPYb56G22pM5qV6yFsUMY0O' },
  },
  {
    label: 'English Thru Drama (7 to 12 years old)',
    title: 'English Can be Fun!',
    text: 'Our program uses fun, hands-on activities such as cooking, field trips, games, and creative play to build confidence and language skills. Campers will develop their speaking and listening skills while preparing for a final drama performance for parents!',
    images: [{ src: `${D}dulwich_9.jpg`, alt: 'Campers with pom-poms and costumes rehearsing their performance' }],
    link: { label: 'Camp pack (PDF)', href: '/files/english-thru-drama-camp-pack.pdf' },
  },
];

// Dulwich's sample week says "Camp Theme Activities" rather than "Camp Themes Activities".
const schedule: Schedule = {
  ...scheduleEn,
  rows: scheduleEn.rows.map((r, i) => (i === 0 && r.cells ? { ...r, cells: r.cells.map((c) => c.replace('Camp Themes', 'Camp Theme')) } : r)),
};

export const dulwich = {
  // NEW
  meta: {
    title: 'Holiday Camps at Dulwich College Singapore (4–14)',
    description:
      'Holiday camps at Dulwich College (Singapore), Bukit Batok, for ages 4–14: Camp River, Mountain, Falcon, English Thru Drama, football and swim. From $750.',
  },
  crumbs: { home: 'Home', page: 'Dulwich College' },
  ogImageAlt: 'Campers at the carnival games stand at Dulwich College',
  hero: {
    image: `${D}dulwich_1.jpg`,
    imageAlt: 'Campers in costumes running a lucky bowling stall on carnival day at Dulwich College',
    title: 'Camps at',
    titleLine2: 'Dulwich College (Singapore)',
    lead: ['Best Holiday Camp for 4 to 14 years old'],
    primary: { label: 'Register now', href: BOOKING_URL },
    secondary: { label: 'View our camps', href: '#camps' },
    /** Chinese subtitle shown under the English lead (marked lang="zh-Hans"); null on the Chinese page. */
    zhLine: '德威国际学校夏令营' as string | null,
  },
  // NEW
  answer: {
    text: 'The Mindful Camp at Dulwich College (Singapore) runs 5-day holiday camps for children aged 4–14 at 71 Bukit Batok West Avenue 8, Singapore 658966. Camps run Monday to Friday, 9:00 am – 4:30 pm, from $750 for a full-day week, with a half-day option for Camp River and optional transport.',
    facts: [
      { label: 'Address', value: `${loc.street}, Singapore ${loc.postalCode}` },
      { label: 'Days', value: 'Monday to Friday' },
      { label: 'Hours', value: '9:00 AM to 4:30 PM' },
      { label: 'Fees', value: 'from: $750 (full day)' },
      { label: 'Camps', value: 'Camp River, Camp Mountain, Camp Falcon, English Thru Drama, Football, Swim' },
      { label: 'Transport', value: 'Available' },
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
    transport: { before: '*Transportation is available. ', link: 'See transport details' },
    lead: 'More than just a holiday camp, this is a unique experience where your child will learn essential life skills while creating unforgettable memories!',
    maps: 'Open in Google Maps',
    funFactAlt: 'Fun fact: we have served over 1000+ happy campers in 2024!',
  },
  camps: {
    title: 'Our Camp Offerings',
    intro: 'The most fun and engaging holiday camp in Singapore!',
    items: camps,
    seeAll: { before: 'See dates and fees for every camp on our ', link: 'Holiday Camps', after: ' page.' },
  },
  themes: { title: 'Camp Themes', items: themes },
  // eyebrowZh: Chinese word after the English eyebrow (marked lang="zh-Hans"); null on the Chinese page.
  highlights: { title: 'Best Friends. Best Camp.', line2: 'Best Memories.', eyebrow: 'Highlights ', eyebrowZh: '课程亮点' as string | null },
  schedule: { title: 'Sample Schedule', caption: 'Sample camp week at Dulwich College', table: schedule },
  gallery: { heading: 'Camp moments at Dulwich College', title: 'Dulwich College camp photos' },
};

export type DulwichContent = typeof dulwich;
