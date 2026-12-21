// Holiday Camps (Oct–Dec), from content/page_02_holiday-camps-singapore.md. NEW copy is marked.
import { BOOKING_URL } from '../../data/site';
import type { CampBlock } from '../shared';

const I = 'holiday-camps-singapore/';

export const holidayCamps = {
  lastUpdated: '2026-12-21',
  // NEW
  meta: {
    title: 'December Holiday Camps Singapore (Ages 4–14) | TMC',
    description:
      'Oct–Dec holiday camps for kids aged 4–14 at Swiss Club and Dulwich College Singapore. Camp River, Mountain, Falcon, ASCENT and more from $750.',
  },
  hero: {
    image: `${I}oct-dec-camps_2.png`,
    imageAlt: 'Two girls playing a beanbag toss game at a holiday camp in Singapore',
    badge: `${I}oct-dec-camps_1.png`,
    title: 'Happy Kids.',
    titleLine2: 'Meaningful Holidays.',
    lead: ['September • October • December', 'Adventure, learning, friendships and memories—all in one holiday experience.'],
    primary: { label: 'Register now', href: BOOKING_URL },
  },
  // NEW
  answer: {
    text: 'The Mindful Camp runs 5-day holiday camps in Singapore during the September, October and December school holidays for children aged 4–14. Camps run Monday to Friday, 9:00 am – 4:30 pm, at Swiss Club and Dulwich College (Singapore), from $750 a week with lunch and snacks included.',
    facts: [
      { label: 'When', value: 'September, October and December school holidays' },
      { label: 'Ages', value: '4–6 Camp River · 7–9 Camp Mountain · 10–14 Camp Falcon' },
      { label: 'Hours', value: 'Monday to Friday, 9:00 am – 4:30 pm' },
      { label: 'Fees', value: 'From $750 for 5 days; half day (ages 4–6) $480' },
      { label: 'Ratio', value: '1:6 (ages 4–6), 1:8 (ages 7–14)' },
      { label: 'Locations', value: 'Swiss Club and Dulwich College (Singapore)' },
    ],
  },
  glance: {
    title: 'Our offerings at a glance~',
    intro: 'Choose a unique camp each week for an unforgettable, well-rounded holiday experience!',
    image: 'homepage/homepage_28.png',
    columns: ['Age Group', '@Swiss Club', '@Dulwich College'],
    rows: [
      { age: '4 to 6 years old', swiss: ['Camp River', 'Football x TMC'], dulwich: ['Camp River'] },
      { age: '7 to 9 years old', swiss: ['Camp Mountain', 'The Resilient Child Camp', 'Football x TMC'], dulwich: ['Camp Mountain', 'English Camp'] },
      { age: '10 to 12 years old', swiss: ['Camp Falcon', 'The Resilient Child Camp', 'Football x TMC'], dulwich: ['Camp Falcon', 'English Camp'] },
    ],
    overnight: { age: '8 to 14 years old', note: '(5 days 1 night)', camps: ['Girls Camp', 'ASCENT'] },
  },
  campsTitle: 'Our Holiday Camps',
  campsIntro: 'The most fun and engaging holiday camp in Singapore!',
  camps: [
    {
      id: 'camp-river',
      title: 'Camp River',
      ages: 'Ages 4 - 6',
      image: `${I}oct-dec-camps_3.jpg`,
      imageAlt: 'Camp River camper with a toy chicken on his cap',
      sticker: `${I}oct-dec-camps_4.png`,
      body: [
        'Camp River is a gentle and magical introduction to camp life.',
        'This season, little campers can dive into a new adventure each week with exciting themed journeys:',
      ],
      list: ['Drama - Stage Stars', 'City Farmer', 'Science at Play'],
      locationIds: ['swiss-club', 'dulwich'],
      fee: '$750.00',
      bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/15741',
      packs: [
        { label: 'Camp Pack (Swiss Club)', href: 'https://drive.google.com/file/d/1W5AhBH8FRi8pJhaqe0SsT2s9No045_TA/view?usp=drive_link' },
        { label: 'Camp Pack (Dulwich College)', href: 'https://drive.google.com/file/d/1sEUJboKbUjpG2WDsDH73Co_QeZQwqQqo/view?usp=drive_link' },
      ],
    },
    {
      id: 'resilient-child-camp',
      title: 'Resilient Child Camp',
      ages: 'Ages 7-12',
      image: `${I}oct-dec-camps_5.jpg`,
      imageAlt: 'Resilient Child campers posing together on the field',
      body: [
        'The Resilient Child Camp blends Social-Emotional Learning (SEL) directly into the excitement of camp life. This September and October, our focus centers on Self-Management with an emphasis on Attention, helping campers build concentration, manage distractions, and direct their focus effectively.',
        'Morning sessions introduce core SEL techniques for focus and regulation, while afternoons transition into active games, creative projects, and group challenges. These interactive activities create natural, real-world opportunities for children to practice sustained attention and self-control in fun social settings.',
      ],
      locationIds: ['swiss-club'],
      fee: '$750.00',
      bookUrl: 'https://themindfulcamp-1.classcard.app/en/event/1218589',
      packs: [
        { label: 'Camp Pack (Swiss Club)', href: 'https://drive.google.com/file/d/1fupo0itPgx09OfNgNG-7GTilK1CWNaCx/view?usp=drive_link' },
        { label: 'About the Resilient Child Camp', href: '/resilient-child-camp' },
      ],
    },
    {
      id: 'camp-mountain',
      title: 'Camp Mountain & Camp Falcon',
      ages: 'Camp Mountain (Ages 7-9) · Camp Falcon (Ages 10-12)',
      tagline: 'Our Most Popular Camps – Camp Mountain & Camp Falcon, where curiosity grows and confidence takes shape.',
      image: `${I}oct-dec-camps_6.png`,
      imageAlt: 'Camp Mountain and Camp Falcon campers cycling on an outdoor trail',
      sticker: `${I}oct-dec-camps_7.png`,
      body: [
        'This season, we bring you Out into the Wild under our Life Skills theme, and Pet Therapy under our Connection theme.',
        'Designed to introduce more structured challenges, campers take on age-appropriate adventures, strengthen teamwork and problem-solving skills, and build deeper peer connections - all while discovering what they are truly capable of.',
      ],
      locationIds: ['swiss-club', 'dulwich'],
      fee: '$750.00',
      bookUrl: BOOKING_URL,
      packs: [
        { label: 'Camp Pack (Swiss Club)', href: 'https://drive.google.com/file/d/1hGEON0J_4w8nPmgtxPtH6ixBlNu1SR9N/view?usp=drive_link' },
        { label: 'Camp Pack (Dulwich College)', href: 'https://drive.google.com/file/d/1B1HghjAzPJMiuhHQan2olujCrqVI_EhT/view?usp=drive_link' },
      ],
    },
    {
      id: 'ascent',
      title: 'ASCENT 5D1N',
      ages: 'Ages 8 - 12',
      tagline: 'An adventure camp for the bold and curious.',
      image: `${I}oct-dec-camps_8.png`,
      imageAlt: 'ASCENT campers walking along a forest trail',
      sticker: `${I}oct-dec-camps_9.png`,
      body: [
        'Over 5 days, participants will embark on an experiential journey filled with exploration, teamwork, and personal growth.',
        'The camp culminates in an exciting overnight stay at Changi Cove Hotel (Thursday), where participants will unwind and reflect on their journey. From navigating nature trails to tackling physical and mental challenges, ASCENT CAMP is about pushing boundaries, building resilience, and creating unforgettable memories.',
      ],
      locationIds: ['swiss-club', 'dulwich'],
      fee: '$950.00',
      bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/45976',
      packs: [{ label: 'Camp Pack', href: 'https://drive.google.com/file/d/1KRg9i-C9aCz5By_jhak_-gbBHzutpZcX/view?usp=sharing' }],
    },
    {
      id: 'girls-camp',
      title: 'Girls Camp 5D1N',
      ages: 'Ages 8 - 12',
      tagline: 'Do It The Girls’ Way!',
      image: `${I}oct-dec-camps_10.jpg`,
      imageAlt: 'Two girls dancing together at Girls Camp',
      body: [
        'Limitless, fearless, and full of sparkle, a camp for adventure, sisterhood, and leadership. A space to be bold, take on challenges, and grow into confident, unstoppable girls. Laugh, explore, and connect while building friendships that last beyond camp.',
      ],
      extra: [{ label: 'Sleepover (Thursday)', value: 'The Mindful Camp Studio@Swiss Club' }],
      locationIds: ['swiss-club', 'dulwich'],
      fee: '$880.00',
      bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/24934',
      packs: [{ label: 'Camp Pack', href: 'https://drive.google.com/file/d/1G_oySU0qd0bXO6_lMLXVhwPntiSMGvIO/view?usp=drive_link' }],
    },
    {
      id: 'boys-camp',
      title: 'Boys Camp 5D1N',
      ages: 'Ages 8 - 12',
      tagline: 'Built for the Bold!',
      image: `${I}oct-dec-camps_11.jpg`,
      imageAlt: 'Boys sitting together on a bench outside the camp studio',
      body: [
        'Wild, adventurous, and full of grit, a camp designed for teamwork, brotherhood, and leadership. A space to step up, tackle big challenges, and build true resilience. Explore, create, and bond while forming strong friendships that last long after camp ends.',
      ],
      after: ['Dates coming soon! Stay tuned.'],
      locationIds: ['swiss-club', 'dulwich'],
      fee: '$880.00',
      bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/48905',
    },
    {
      id: 'football',
      title: 'Football X Multi-Activity',
      ages: 'Ages 4-12',
      tagline: '⚽🌿 Ready for the ultimate hybrid camp experience?',
      image: `${I}oct-dec-camps_12.webp`,
      imageAlt: 'Children playing a football match with Foundation Football coaches',
      body: [
        'Imagine this:',
        'Mornings on the field building skills, teamwork and confidence with Foundation Football. Afternoons winding down with engaging, hands-on fun activities that stretch the mind and steady the body.',
        'High energy. Deep focus.',
        'Movement and meaning - all in one day.',
      ],
      locationIds: ['swiss-club'],
      fee: '$880.00',
      bookUrl: 'https://themindfulcamp-1.classcard.app/en/course/20565',
      packs: [
        { label: 'Camp Pack (Swiss Club)', href: 'https://drive.google.com/file/d/10nZL6nBIF9onHVVdzjfGfoLWqUH5mm6D/view?usp=drive_link' },
        { label: 'More about sports camps', href: '/multi-sports-camp#football' },
      ],
    },
  ] satisfies CampBlock[],
  lunch: {
    title: 'Lunch &',
    titleLine2: 'Transport.',
    quote: '"Parents! We\'ve got you!"',
    body: [
      'A daily lunch is provided, together with morning and afternoon snacks, ensuring your child is ready for a full day of activities.',
      'Need transport? Our third-party Maxicab ride does shuttle pickups and home pickup from various location.',
    ],
    image: `${I}oct-dec-camps_13.png`,
    links: [
      { label: 'Lunch menu', href: 'https://drive.google.com/drive/folders/1vqW8ukZ10m4y6iQXF047-E-NBClK9pgV' },
      { label: 'Transportation', href: 'https://www.maxicabridetmc.com/' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    intro: 'Check out our FAQs for quick answers! Didn’t find what you need? Whatsapp us 📞 +65 9797 0091',
    image: `${I}oct-dec-camps_14.png`,
    moreTitle: 'More questions from parents', // NEW
  },
  pillars: { title: 'A space for growth, connections', titleLine2: 'and play all year round', subtitle: 'Core Pillars' },
  galleryTitle: 'Camp moments', // NEW (visually hidden heading for the gallery)
  // Interface strings used in the page markup.
  ui: {
    crumbs: { home: 'Home', page: 'Holiday Camps' },
    glanceTable: 'Camps by age group and location',
    register: 'Register now',
    compare: {
      title: 'Which camp is right for my child?',
      intro: 'Compare all our camps by age, focus, price and location.',
      caption: 'Camps compared by age, focus, price and location',
    },
    parentNote: { before: 'Full details on fees, transport and dietary needs are on ', link: 'Parent Info', after: '.' },
    galleryLabel: 'Holiday camp photos',
  },
};

export type HolidayCampsContent = Omit<typeof holidayCamps, 'camps'> & { camps: CampBlock[] };
