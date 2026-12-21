// Home page copy, word for word from content/page_01_homepage.md unless marked NEW
// (new copy is listed in CHANGES.md for client approval).
import { BOOKING_URL, site } from '../../data/site';

export const home = {
  // NEW: SEO title and description
  meta: {
    title: 'Holiday Camps Singapore for Kids 4–14 | The Mindful Camp',
    description:
      'Award-winning holiday camps in Singapore for kids aged 4–14 at Swiss Club and Dulwich College. 5-day camps from $750, lunch included. Book now.',
  },
  hero: {
    image: 'homepage/homepage_2.jpg',
    imageAlt: 'Children in Mindful Camp T-shirts playing a water game at a Singapore holiday camp',
    title: 'The most trusted, well loved holiday camps for kids in Singapore!',
    text: '**Holiday Camps, Summer and Spring Break Camps** for kids **ages 4 to 14**!',
    primary: { label: 'Register now', href: BOOKING_URL },
    secondary: { label: 'View our camps', href: '#camps' },
  },
  // NEW: answer-first summary and key facts
  answer: {
    text: `${site.name} runs 5-day holiday camps for children aged 4–14 at Swiss Club and Dulwich College Singapore, from SGD 750. Camps run Monday to Friday, 9:00 am to 4:30 pm, during the school holidays, with lunch and two snacks included every day.`,
    facts: [
      { label: 'Ages', value: '4 to 14 years old' },
      { label: 'Hours', value: 'Monday to Friday, 9:00 am – 4:30 pm' },
      { label: 'Ratio', value: '1:6 (ages 4–6), 1:8 (ages 7–14)' },
      { label: 'Price', value: 'From $750 for 5 days' },
      { label: 'Locations', value: 'Swiss Club and Dulwich College (Singapore)' },
      { label: 'Included', value: 'Daily lunch, morning and afternoon snacks' },
      { label: 'Transport', value: 'Optional MaxiCab shuttle and home pickup' },
    ],
  },
  summer: {
    title: 'Summer (June - August) Camp',
    image: 'homepage/homepage_3.png',
    imageAlt: 'Illustrated collage of Mindful Camp campers hiking with flags and doing science, cooking and crafts',
    groups: [
      {
        heading: 'Thematic Camps',
        items: [
          { name: 'Camp River (4 - 6 y.o)', detail: ['Earthopia (Dr. Seuss) | Astro Adventure', 'Amazing Rainforest | Wonder Lab'] },
          { name: 'Camp Mountain & Falcon (7 - 14 y.o)', detail: ['Into The Wild | Connections'] },
        ],
      },
      {
        heading: 'Social Emotional Learning',
        items: [{ name: 'The Resilient Child Camp (7 - 14 y.o)', detail: ['Self Management', 'Self Awareness'] }],
      },
      {
        heading: '5 Days 1 Night Camps',
        items: [
          { name: 'Girls Camp (8 - 12 y.o)', detail: [] },
          { name: 'ASCENT (8 - 14 y.o)', detail: [] },
        ],
      },
    ],
    primary: { label: 'Register now', href: BOOKING_URL },
    // Live site linked "Learn More" back to the Home page; it now goes to the camps overview.
    secondary: { label: 'Learn more', href: '/holiday-camps-singapore' },
  },
  awards: [
    { src: 'homepage/homepage_4.png', alt: 'Sassy Mama Reader Awards 2024 winner' },
    { src: 'homepage/homepage_5.png', alt: "Readers' Choice Awards 2024 finalist, Best Kids' Holiday Camp" },
    { src: 'homepage/homepage_6.png', alt: 'American Camp Association member' },
    { src: 'homepage/homepage_7.jpg', alt: 'Childsafeguarding.com recognized company' },
  ],
  locations: {
    title: 'Our Camp Locations',
    cards: [
      { id: 'swiss-club', title: 'Camps @ Swiss Club', image: 'homepage/homepage_8.jpg', imageAlt: 'Open-air studio surrounded by greenery at Swiss Club Singapore', button: 'Swiss Club camps' },
      { id: 'dulwich', title: 'Camps @ Dulwich College (Singapore)', image: 'homepage/homepage_9.jpg', imageAlt: 'Dulwich College Singapore campus buildings and sports field', button: 'Dulwich College camps' },
    ],
  },
  multiActivity: {
    title: 'Our Multi Activity Camps',
    subtitle: 'The most fun and engaging holiday camps in Singapore!',
    ids: ['camp-river', 'camp-mountain', 'camp-falcon', 'resilient-child-camp', 'adventure-overnight', 'mindful-academy'],
  },
  sports: {
    title: 'Our Multi Sports Camps',
    subtitle: 'The most fun and engaging holiday camps in Singapore!',
    ids: ['football', 'olympia', 'swim'],
  },
  // NEW: comparison table intro
  compare: {
    title: 'Which camp is right for my child?',
    intro: 'Compare our camps by age, focus, price and location. Every camp runs for 5 days, Monday to Friday.',
  },
  whyUs: {
    title: 'Why Us?',
    features: [
      {
        title: 'Wide Range of Activities!',
        image: 'homepage/homepage_20.jpg',
        imageAlt: 'Campers in costume posing with a dinosaur mascot on the field at Dulwich College',
        body: [
          'We offer a range of holiday camp themes for children aged 4 to 14, thoughtfully designed for the school break. At the heart of The Mindful Camp is our signature 5-day programme, which supports children’s development across the heart, mind, and body.',
        ],
      },
      {
        title: 'Low Camper to Facilitator Ratio!',
        image: 'homepage/homepage_21.png',
        imageAlt: 'Small group of campers working with a facilitator at The Mindful Camp',
        body: ['To encourage friendships, bonding and social learning at camp, we tailor our programmes to suit different age groups.'],
        list: { heading: 'Teacher to Camper Ratio', items: ['4 to 6 years old, 1:6', '7 to 14 years old, 1:8'] },
      },
      {
        title: 'Happy Leader, Happy Campers!',
        image: 'homepage/homepage_22.png',
        imageAlt: 'Smiling camp leader with campers at The Mindful Camp',
        body: [
          'The Mindful Camp Team is also affectionately known to care deeply for our campers. Our staff are selected and retained entirely on their abilities to effectively relate to children and uphold our camp values.',
        ],
      },
    ],
  },
  testimonials: {
    title: 'Trusted By Parents',
    intro:
      'Don’t just take our word for it - here’s a peek at what parents are saying about the unforgettable summers their kids have had and why they keep signing them up year after year!',
    reviewsLink: { label: 'Read more Google reviews', href: site.googleReviewsUrl },
    items: [
      {
        author: 'Daphne Lim',
        avatar: 'homepage/homepage_23.jpg',
        body: 'Everything is fuss free and well organised. My 10 year old son enjoyed the activities, food, learnings and engagement with new friends and coaches. He is looking forward to the next holiday camp!',
      },
      {
        author: 'Yuan Li',
        avatar: 'homepage/homepage_24.jpg',
        body: 'My son spent a wonderful time at The Mindful Camp. The camp site was beautiful and comfortable. Though it was the first time he joined a camp abroad, the teachers Dini, Kai, Aidil and Nas helped out a lot, so that my son could get well engaged and enjoyed the 5-day camp. I will definitely recommend The Mindful Camp to my friends back in Shanghai.',
      },
      {
        author: 'M.S.',
        avatar: 'homepage/homepage_25.jpg',
        body: 'My 7 year old son attended Camp River for the first time from Japan this past July. He was a little nervous, but the staff was very kind and made him feel at ease. There was a shuttle bus service from the nearest station to where we were staying, which was very convenient. The bus service was shared with us in real time via chat in the school in real time. My son especially enjoyed the dance, he had a lot of fun making friends from other countries, and he will definitely come back! I will definitely come back!',
      },
      {
        author: 'Anna M.',
        avatar: 'homepage/homepage_26.png',
        body: 'My son loved this camp and has repeatedly told me "this is the best camp I\'ve ever been to." The food provided was also great for a picky eater like my son. He said "It\'s like they just know me!" If I had any questions or concerns, they were addressed promptly. Overall a happy Mum and a happy son!',
      },
    ],
  },
  enrolment: {
    // NEW: heading (the live section had none, only the poster)
    title: 'Enrolment dates',
    poster: 'homepage/homepage_27.png',
    posterAlt: 'Camp dates colour key: Camp River, Camp Mountain, Falcon Camp, English Camp, Swimming at Dulwich, Girls Camp, Resilient Child Camp, Olympia, ASCENT Sleepover, Football at Swiss Club',
    decoration: 'homepage/homepage_28.png',
    button: { label: 'Book now', href: BOOKING_URL },
  },
  // Small interface lines in the page markup (NEW unless they were on the live site).
  ui: {
    learnMoreSr: ' about our holiday camps',
    awardsLabel: 'Awards and accreditation',
    exploreSports: 'Explore our multi-sports camps',
    compareCaption: 'Camps compared by age, focus, price and location',
    compareNote: { before: 'Fees, transport and lunch details are on', parentInfo: 'Parent Info', middle: '. Not sure which camp fits?', contact: 'Contact us', after: '.' },
    seeDates: 'See all holiday camp dates',
    reviewsNote: '',
  },
};

export type HomeContent = typeof home;
