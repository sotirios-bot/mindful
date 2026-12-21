// Sports Camp: Football Adventure Camp, Camp Olympia and Swim Camp.
// Body copy word for word from content/page_06_multi-sports-camp.md unless marked NEW.
import { BOOKING_URL, pages } from '../../data/site';

export const M = 'multi-sports-camp/';
export const FOOTBALL_URL = 'https://themindfulcamp-1.classcard.app/en/course/20565';

export interface Half { time: string; title: string; image: string; imageAlt: string; body: string[]; list?: string[]; note?: string; logo?: string }
export interface Programme { id: string; title: string; kicker?: string; tone: 'white' | 'sand' | 'light'; halves: [Half, Half]; price: string; ages: string; buttons: { label: string; href: string; variant?: 'primary' | 'outline' }[] }

export const multiSports = {
  // NEW
  meta: {
    title: 'Sports Holiday Camps Singapore: Football, Swim, Tennis',
    description:
      'Sports holiday camps for ages 4–14: Football Adventure Camp, Camp Olympia (swim + tennis) and Swim Camp, with Mindful Camp afternoons. From $880.',
  },
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Holiday Camps', path: pages.holidayCamps },
    { name: 'Sports Camp', path: pages.multiSports },
  ],
  ogImageAlt: 'A boy dribbling a football and a girl with a tennis racket',
  hero: {
    imageAlt: 'A boy dribbling a football next to a girl hitting a tennis ball',
    title: 'Sports Camp',
    lead: ['The perfect blend of sports and life skills in one camp!'],
    primary: { label: 'Register now', href: FOOTBALL_URL },
  },
  // NEW
  answer: {
    text: 'The Mindful Camp’s sports camps pair a morning of coached sport with an afternoon of Mindful Camp adventure and life skills, Monday to Friday until 4:30 pm. Choose the Football Adventure Camp with Foundation Football Club (ages 4–12, $880), Camp Olympia swim + tennis (ages 6–12, $960) or Swim Camp (ages 7–14, $880).',
    facts: [
      { label: 'Football Adventure Camp', value: 'Ages 4 to 12 · $880 (5-day) · Swiss Club' },
      { label: 'Camp Olympia', value: 'Ages 6 to 12 · $960 (5-day) · swim + tennis' },
      { label: 'Swim Camp', value: 'Ages 7 to 14 · $880 (5-day)' },
      { label: 'Mornings', value: 'Coached sport (from 8:30 or 9:00am to 12:00pm)' },
      { label: 'Afternoons', value: 'The Mindful Camp, 12:00pm to 4:30pm, lunch and snacks included' },
    ],
  },
  why: {
    title: 'Why Sports Camp?',
    body: [
      'In partnership with experienced coaches and experts in their sports, we bring you a range of exciting Sports Adventure Camps.',
      'We love sports - they get children moving while building confidence, teamwork and resilience. By combining our partners’ sporting expertise with The Mindful Camp’s strength in life skills and adventure, we bring together the best of both worlds.',
    ],
    button: 'Register here',
    videoLabel: 'Video: campers lining up for a relay race on the football pitch',
    play: 'Play video',
    pause: 'Pause video',
  },
  programmes: [
    {
      id: 'football',
      title: 'NEW Football Adventure Camp',
      kicker: 'A new experience for every camper!',
      tone: 'white',
      halves: [
        { time: 'Morning: 9:00am to 12:00pm', title: 'Football', image: 'holiday-camps-singapore/oct-dec-camps_12.webp', imageAlt: 'Children playing a football match with Foundation Football coaches', body: ['Partnering with one of the best football clubs for 4-12 y.o., Foundation Football Club offers structured football drills, skills and matches.'], logo: `${M}multi-sports_3.png` },
        { time: 'Afternoon: 12:00pm to 4:30pm', title: 'The Mindful Camp', image: `${M}multi-sports_4.jpg`, imageAlt: 'Campers cheering during an outdoor water game', body: ["With The Mindful Camp's signature approach to outdoor adventure and life skills. Every afternoon is a brand-new adventure - Navigate, Explore, Build and Connect."] },
      ],
      price: '$880 (5-day)',
      ages: 'Ages 4 to 12',
      buttons: [
        { label: 'Sample camp pack (PDF)', href: '/files/football-adventure-camp-sample-pack.pdf', variant: 'outline' },
        { label: 'Register here', href: FOOTBALL_URL },
      ],
    },
    {
      id: 'olympia',
      title: 'Camp Olympia',
      tone: 'sand',
      halves: [
        { time: 'Morning: 8:30am to 12:00pm', title: 'Swim + Tennis', image: `${M}multi-sports_5.jpg`, imageAlt: 'Young swimmers in goggles practising with a coach in the pool', body: ['Your child will have the opportunity to participate in engaging drills, improve their footwork, and enjoy thrilling friendly matches, leaving them with a smile on their face.'], note: '*Campers MUST be able to swim 10m without aid to participate' },
        { time: 'Afternoon: 12:00pm to 4:30pm', title: 'The Mindful Camp', image: `${M}multi-sports_7.png`, imageAlt: 'Campers playing a tug-of-war team game on the court', body: ['Engaged in crafts, life-skills, field trip and more, with exciting activities all day long—plus tasty lunch and snacks to keep them fueled!'] },
      ],
      price: '$960 (5-day)',
      ages: 'Ages 6 to 12',
      buttons: [{ label: 'Register here', href: BOOKING_URL }],
    },
    {
      id: 'swim',
      title: 'Swim Camp x The Mindful Camp',
      tone: 'white',
      halves: [
        { time: 'Morning: 9:00am to 12:00pm', title: 'Swimming', image: `${M}multi-sports_8.jpg`, imageAlt: 'Swimmers training in lanes in an outdoor pool', body: ['Who Should Attend?'], list: ['Swimmers (ages 7-14) looking to elevate their technical skills.', 'Swimmers wanting to maintain fitness and refine skills during school breaks.'] },
        { time: 'Afternoon: 12:00pm to 4:30pm', title: 'The Mindful Camp', image: `${M}multi-sports_9.jpg`, imageAlt: 'Campers climbing a tree together', body: ['Engaged in crafts, life-skills, field trip and more, with exciting activities all day long—plus tasty lunch and snacks to keep them fueled!'] },
      ],
      price: '$880 (5-day)',
      ages: 'Ages 7 to 14',
      buttons: [{ label: 'Register here', href: BOOKING_URL }],
    },
  ] as Programme[],
  footballLogoAlt: 'Foundation Football Club logo',
  tracks: {
    title: 'Two Different Age Group Tracks',
    junior: {
      title: 'Junior Camp (Ages 4–6)',
      text: 'A gentler pace built around discovery and play: water games and team challenges, swimming, an outdoor trip, cooking and baking, and a gratitude exchange to close the week - balanced with quieter "Pause & Recharge" time and a Friday carnival finale.',
      button: 'Book here',
      ariaLabel: 'Book here: Junior Camp',
    },
    senior: {
      title: 'Senior Camp (Ages 7–12)',
      text: 'A week-long journey through five themes, one per day:',
      themes: [
        ['Explore', 'hikes and outdoor discovery missions'],
        ['Navigate', 'map reading and a budget challenge'],
        ['Solve', 'strategy and brain games'],
        ['Build', 'team inventions and cardboard engineering'],
        ['Contribute', 'giving back to the community and helping others'],
      ] as [string, string][],
      button: 'Book here',
      ariaLabel: 'Book here: Senior Camp',
    },
  },
  join: {
    title: 'Why Join',
    titleLine2: 'Multi- Sports?',
    items: [
      'Professional Coaches for development',
      'Kickstart your day with fun and active sports!',
      'Perfect for kids who want a mix of sports and play!',
      'Sharpen your skills in specific sports!',
      'Develop social-emotional skills in the afternoon',
      'Build confidence and respect through teamwork',
    ],
    imageAlt: 'Heart, mind, body',
  },
};

export type MultiSportsContent = typeof multiSports;
