// Parents' Information. Body copy word for word from content/page_09_parent-info.md unless marked NEW.
import { BOOKING_URL, pages, site } from '../../data/site';

export const P = 'parent-info/';
export const LAST_UPDATED = '2026-12-21';

export const parentInfo = {
  // NEW
  meta: {
    title: 'Parent Info: Camp Fees, Transport, Lunch & FAQs | TMC',
    description:
      'Everything parents need: camp fees from $750, Maxicab shuttle and home pickup, daily lunch and dietary options, registration help and FAQs.',
  },
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Parent Info', path: pages.parentInfo },
  ],
  ogImageAlt: "A camper in an astronaut helmet on a facilitator's shoulders",
  hero: {
    imageAlt: "A camper in an astronaut helmet riding on a facilitator's shoulders",
    title: "Parents' Information",
    lead: ['Our commitment to you -', '"Passionate about fun, wholehearted in care. Because every connection shapes childhood"'],
    primary: { label: 'Register now', href: BOOKING_URL },
    secondary: { label: 'Read the FAQs', href: '#faq' },
  },
  // NEW
  answer: {
    text: '5-day camps at The Mindful Camp cost from $750 a week (multi-sport camps from $880) and run 9:00 am – 4:30 pm. Lunch and two snacks a day are included, with vegetarian, gluten-free, egg & dairy-free and seafood-free options. Transport is booked separately with MaxiCab Ride: shuttle points from $60 a week, or home pickup from $250 a week.',
    facts: [
      { label: 'Signature camps', value: 'River, Mountain, Falcon, Resilient Child Camp: from $750' },
      { label: 'Multi-sport camps', value: 'From $880 per week' },
      { label: 'Hours', value: 'Monday to Friday, 9:00 am – 4:30 pm' },
      { label: 'Lunch', value: 'Lunch and two snacks daily, dietary options available' },
      { label: 'Transport', value: 'MaxiCab Ride: shuttle $60–$120/week, home pickup $250–$350/week' },
      { label: 'Questions', value: `WhatsApp ${site.phoneDisplay}` },
    ],
  },
  onThisPage: {
    label: 'On this page',
    links: [['#locations', 'Locations'], ['#rates', 'Rates'], ['#transport', 'Transport'], ['#lunch', 'Lunch'], ['#reviews', 'Reviews'], ['#faq', 'FAQ']] as [string, string][],
  },
  locations: {
    title: 'Our Camp Locations',
    swiss: { title: 'Camps @ Swiss Club', imageAlt: 'Open-air camp studio surrounded by greenery at Swiss Club', button: 'Camps' },
    dulwich: { title: 'Camps @ Dulwich College (Singapore)', imageAlt: 'Campers at the Dulwich College (Singapore) campus', button: 'Camps' },
  },
  rates: {
    title: 'Rates',
    signature: {
      title: '5-Day Signature Camp',
      caption: '5-Day Signature Camp rates',
      rows: [['River', '/holiday-camps-singapore#camp-river'], ['Mountain', '/holiday-camps-singapore#camp-mountain'], ['Falcon', '/holiday-camps-singapore#camp-falcon'], ['Resilient Child Camp', pages.resilientChildCamp]] as [string, string][],
      price: 'from $750',
    },
    multi: {
      title: 'Multi-Sport Camps',
      before: 'From $880 per week. Please contact us via ',
      link: 'WhatsApp',
      after: ' before booking.',
    },
    button: 'Register now',
  },
  transport: {
    title: 'Transportation Option',
    logoAlt: 'MaxiCab Ride logo',
    partnerTitle: 'Transportation Service Partner',
    vanAlt: 'Campers sitting in a MaxiCab van',
    partnerText: 'All transport bookings and payments will be handled directly with MaxiCab Ride. Any scheduling or service quality concerns should be addressed with the provider, as these matters are independent of Mindful Camp.',
    shuttle: {
      title: 'Shuttle Bus Pickup',
      pointsTitle: 'Shuttle Bus Point',
      points: ['Sixth Avenue', 'Newton', 'Great World City', 'Harbourfront', 'others'],
      priceTitle: 'Price',
      prices: ['$60 - $80/week', '$80/week', '$80/week', '$120/week'],
    },
    home: {
      title: 'Direct Two way Home Pick Up',
      price: 'from $250 - $350/week',
      before: '*contact ',
      after: ' before booking',
    },
    button: 'MaxiCab booking page',
  },
  lunch: {
    imageAlt: 'A camper serving plates of food at the lunch table',
    eyebrow: 'Lunch',
    title: 'Lunch and Snacks',
    lead: 'Campers are served a packet of nutritious lunches daily. Snacks are provided twice a day. In addition, our caterer offers options for regular, vegetarian, gluten-free, egg & dairy-free and seafood-free options.',
    dulwich: 'For Dulwich College (Singapore) food is catered by VICTUS Catering.',
    dietTitle: 'Special Dietary Requirements',
    dietText: 'Please let us know if your child has other special dietary requirements or allergies.',
    button: 'Read more: lunch menus',
  },
  reviews: {
    title: 'What Our Parents Say',
    items: [
      { author: 'Riccardo Tan', body: 'My daughter had so much to share with us everyday when we pick her from the camp. The overnight Glamping experience on the last evening to her was super memorable.\nMost importantly, I felt she came out of the camp a much more Mindful individual!' },
      { author: 'Itsuki Takahashi', body: 'My child has been to a few famous camps in SG, and she definitely says this is the best one. She had fun every day.\nThank you to the staff, Hairul & Dinah. They are so attentive, kind, and well-cared for children. I will surely send my little one next time.' },
      { author: 'Vanna Trinh', body: "There's a wide range of fun and educational activities, both indoors and outdoors, including exciting field trips, and the camp leaders are very friendly and professional.\nOver the past 2 years, our son has attended 4 times and he will definitely go again. Highly recommend!" },
    ],
    note: '',
    more: 'Read more reviews on Google',
  },
  faq: {
    title: 'Frequently Asked Questions',
    lead: 'Find answers to questions we always receive. If your query is not there, send us a message!',
    help: "We're here to help!",
    message: 'Send us a message',
    whatsapp: 'WhatsApp us',
    moreTitle: 'More questions from parents',
  },
  gallery: {
    title: 'Camp photos',
    // NEW alt text (the Wix grid had none)
    images: [
      [`${P}parent-info_9.jpg`, 'Campers playing a game on coloured dots with a facilitator'],
      ['resilient-child-camp/resilient-child-camp_9.jpg', 'Campers presenting a model house they built together'],
      [`${P}parent-info_10.jpg`, 'Two girls in goggles laughing in the pool'],
      [`${P}parent-info_11.jpg`, 'Group of campers in camp T-shirts on the field'],
      [`${P}parent-info_12.jpg`, 'A young camper hopping in a sack race'],
      [`${P}parent-info_13.jpg`, 'Campers waving with a donut costume mascot'],
      [`${P}parent-info_14.jpg`, 'Campers giving a thumbs up in the studio'],
      ['dulwich-holiday-camps/dulwich_12.png', 'Campers with a Spider-Man mascot on the Dulwich College field'],
      [`${P}parent-info_15.jpg`, 'Two girls smiling together indoors'],
      ['homepage/homepage_15.jpg', 'Campers concentrating on a lesson'],
      [`${P}parent-info_16.jpg`, 'Campers splashing water in the garden'],
      [`${P}parent-info_17.png`, 'Campers baking muffins together'],
      [`${P}parent-info_18.jpg`, 'Campers in a water fight outdoors'],
      [`${P}parent-info_19.jpg`, 'A camper throwing a ball at a can-knockdown game'],
      ['dulwich-holiday-camps/dulwich_9.jpg', 'Campers with pom-poms rehearsing a performance'],
      [`${P}parent-info_20.jpg`, 'Campers in bunny ears dancing at a party'],
      [`${P}parent-info_21.jpg`, 'A big group of campers cheering in front of the clubhouse'],
      [`${P}parent-info_22.png`, 'Campers grilling food at a glamping tent'],
      [`${P}parent-info_23.png`, 'Two girls rolling dough in a cooking class'],
      [`${P}parent-info_24.png`, 'Campers in costumes, one in a rainbow wig'],
      [`${P}parent-info_25.png`, 'Campers at a barbecue table outdoors'],
      ['dulwich-holiday-camps/dulwich_17.png', 'Two campers in a woven garden pod'],
      [`${P}parent-info_26.png`, 'Large group of campers on carnival day'],
      ['dulwich-holiday-camps/dulwich_28.png', 'A camper sitting in a paddling pool on the field'],
      [`${P}parent-info_27.jpg`, 'All the campers together for a group photo'],
    ].map(([src, alt]) => ({ src, alt })),
  },
};

export type ParentInfoContent = typeof parentInfo;
