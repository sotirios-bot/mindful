// Content shared by several pages, word for word from the content files unless marked NEW.
import type { LocationId } from '../data/site';

export interface CampBlock {
  id: string;
  title: string;
  ages?: string;
  tagline?: string;
  image: string;
  imageAlt: string;
  sticker?: string;
  body: string[];
  list?: string[];
  after?: string[];
  /** Chinese lines shown under the English copy (marked lang="zh-Hans"). */
  zh?: string[];
  /** Two-column table shown after the body (e.g. skills table). */
  table?: { caption: string; head: [string, string]; rows: [string, string][] };
  /** Non-link label shown in place of a booking button, e.g. "Coming soon". */
  status?: string;
  locationIds?: LocationId[];
  /** Overrides the location line text (e.g. Chinese wording). */
  locationText?: string;
  fee?: string;
  extra?: { label: string; value: string }[];
  bookUrl?: string;
  bookLabel?: string;
  packs?: { label: string; href: string }[];
}

export interface Pillar {
  name: string;
  icon: string;
  photos: { src: string; alt: string; caption: string }[];
}

export interface Schedule {
  days: string[];
  rows: { label: string; cells?: string[]; span?: string }[];
}

const P = 'holiday-camps-singapore/';

/** Core Pillars. Pass captions in the page language. */
export function pillars(lang: 'en' | 'zh' = 'en', variant: 'standard' | 'dulwich' = 'standard'): Pillar[] {
  const c =
    lang === 'en'
      ? ['Mindfulness', 'Dress-Up Day', 'Master Cooking', 'Creative Crafts', 'Field Trip', 'Swimming', 'Water Play', 'Carnival Day']
      : ['正念', '角色扮演', '烹饪', '创意手工', '校外教学', '游泳', '玩水', '嘉年华'];
  const a = (en: string, zh: string) => (lang === 'en' ? en : zh);
  const names = lang === 'en' ? ['Mindfulness', 'Arts', 'Nature', 'Play'] : ['正念 Mindfulness', '艺术 Arts', '自然 Nature', '玩耍 Play'];
  const nature =
    variant === 'dulwich'
      ? [
          { src: 'dulwich-holiday-camps/dulwich_10.jpg', alt: a('Campers on a nature field trip', '在大自然中参加校外教学的营员'), caption: c[4] },
          { src: 'dulwich-holiday-camps/dulwich_11.png', alt: a('Campers smiling in the pool at Dulwich College', '在德威国际学校泳池里微笑的营员'), caption: c[5] },
        ]
      : [
          { src: `${P}oct-dec-camps_22.jpg`, alt: a('Camper cycling on a field trip', '校外教学中骑自行车的营员'), caption: c[4] },
          { src: `${P}oct-dec-camps_23.jpg`, alt: a('Young campers playing in the pool', '在泳池里玩耍的小营员'), caption: c[5] },
        ];
  return [
    {
      name: names[0],
      icon: `${P}oct-dec-camps_15.png`,
      photos: [
        { src: `${P}oct-dec-camps_16.jpg`, alt: a('Campers sitting cross-legged in a mindfulness circle', '营员们围成一圈盘腿而坐，进行正念练习'), caption: c[0] },
        { src: `${P}oct-dec-camps_17.jpg`, alt: a('Children in costumes on Dress-Up Day', '角色扮演日穿着戏服的孩子们'), caption: c[1] },
      ],
    },
    {
      name: names[1],
      icon: `${P}oct-dec-camps_18.png`,
      photos: [
        { src: `${P}oct-dec-camps_19.jpg`, alt: a('Campers preparing food in a cooking class', '在烹饪课上准备食物的营员'), caption: c[2] },
        { src: `${P}oct-dec-camps_20.png`, alt: a('Young campers painting a craft project', '正在为手工作品上色的小营员'), caption: c[3] },
      ],
    },
    { name: names[2], icon: `${P}oct-dec-camps_21.png`, photos: nature },
    {
      name: names[3],
      icon: `${P}oct-dec-camps_24.png`,
      photos: [
        { src: `${P}oct-dec-camps_25.png`, alt: a('Children playing with a rainbow water sprinkler', '在彩虹喷水器旁玩水的孩子们'), caption: c[6] },
        { src: `${P}oct-dec-camps_26.jpg`, alt: a('Campers watching a show on Carnival Day', '嘉年华当天观看表演的营员'), caption: c[7] },
      ],
    },
  ];
}

export const pillarNote =
  '*Activities may vary depending on the theme and the day’s scheduled programme.活动内容可能会根据主题和当天的课程安排有所不同。';

export const scheduleEn: Schedule = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  rows: [
    { label: 'AM', cells: ['Welcome Cheers & Games', 'Camp Themes Activities', 'Camp Themes Activities', 'Camp Themes Activities', 'Camp Themes Activities'] },
    { label: 'AM', cells: ['Creative Crafts', 'Master Cooking', 'Field Trip', 'Creative Crafts', 'Mindfulness'] },
    { label: 'Lunch', span: 'Mindful Eating (Lunch)' },
    { label: 'PM', cells: ['Wetland Water Game', 'Mindfulness', 'Field Trip', 'Swimming', 'Carnival Prep'] },
    { label: 'PM', cells: ['Wetland Warrior', 'Creative Crafts', 'Field Trip', 'Mindfulness', 'Carnival'] },
  ],
};

export const scheduleZh: Schedule = {
  days: ['周一', '周二', '周三', '周四', '周五'],
  rows: [
    { label: '上午', cells: ['欢迎仪式 & 游戏', '主题活动', '主题活动', '主题活动', '主题活动'] },
    { label: '上午', cells: ['创意手工', '烹饪', '校外教学', '创意手工', '正念'] },
    { label: '午餐', span: '正念午餐' },
    { label: '下午', cells: ['玩水游戏', '正念', '校外教学', '游泳', '嘉年华准备'] },
    { label: '下午', cells: ['水中小战士', '创意手工', '校外教学', '正念', '嘉年华'] },
  ],
};

// NEW: alt text for the gallery photos (the Wix gallery had none).
const holidayAlts = [
  'Young campers sitting on the floor listening during a camp activity',
  'Campers splashing water during a water fight among the trees',
  'A large group of campers in Mindful Camp T-shirts lined up outdoors',
  'Campers outside a bell tent on the lawn during a glamping night',
  'Camper in a football jersey sliding down an inflatable water slide',
  'Two boys posing happily in front of a sports hall',
  'Campers cheering at long tables in the camp studio',
  'A camp leader dancing with campers indoors',
  'Two young campers smiling together in the camp studio',
  'Campers racing down a water slide on the lawn',
  'Campers in inflatable rings in the sea at an island field trip',
  'Camper on a slip-and-slide while friends watch',
  'A facilitator teaching campers at a whiteboard',
  'Children making dough during a cooking activity',
  'Campers playing with beach balls on a covered court',
  'Campers sitting together in a classroom activity',
  'Children running past a water slide in the garden',
  'A camper on a swing while a camp leader watches',
  'Campers and a camp leader playing by the swings',
  'Young campers cheering with thumbs up in the studio',
  'A smiling camper in a sun hat on a swing',
  'A happy young camper laughing outdoors',
  'A camp leader chatting with a young camper',
  'A camp leader dancing with a camper',
  'Two young friends posing by a paddling pool',
];
const ext: Record<number, string> = { 32: 'png', 33: 'png', 38: 'png', 39: 'png', 40: 'png', 45: 'png' };
export const holidayGallery = holidayAlts.map((alt, i) => {
  const n = 29 + i;
  return { src: `${P}oct-dec-camps_${n}.${ext[n] ?? 'jpg'}`, alt };
});

const dulwichAlts = [
  'Campers with Spider-Man and superhero costumes on the Dulwich College field',
  'Camper running across the grass with a water blaster',
  'Two campers playing with water blasters in the garden',
  'Boy aiming a water blaster on the lawn',
  'Camper in a sun hat playing with a water blaster among plants',
  'Two campers sitting in a woven play pod',
  'Two boys in Mindful Camp T-shirts giving a peace sign',
  'Three girls in princess costumes on Dress-Up Day',
  'Surprised camper during a baking activity',
  'Young camper shaping dough at a cooking table',
  'Large group photo of campers in costumes in the courtyard',
  'Campers in sun hats cheering on the artificial grass',
  'Campers shopping in a supermarket on a field trip',
  'Campers posing in a shop aisle during a field trip',
  'Camper making giant bubbles on the sports field',
  'Young camper in a tutu making a giant bubble',
  'Camper splashing in a paddling pool on the field',
  'Two campers in a paddling pool with cups on their heads',
  'Campers in front of the Dulwich College Singapore sign',
];
export const dulwichGallery = dulwichAlts.map((alt, i) => ({ src: `dulwich-holiday-camps/dulwich_${12 + i}.png`, alt }));

/** SEL competency tiles (Resilient Child Camp + Programme). */
const RC = 'resilient-child-camp/';
export const selTiles = {
  socialAwareness: { title: 'Social Awareness', text: 'Show understanding and empathy for others', image: `${RC}resilient-child-camp_8.jpg`, imageAlt: 'Two girls dancing together on the basketball court' },
  selfManagement: { title: 'Self Management', text: "Understanding and managing emotions and behaviours to achieve one's goal", image: `${RC}resilient-child-camp_9.jpg`, imageAlt: 'Campers presenting a model house they built together' },
  relationshipSkills: { title: 'Relationship Skills', text: 'Forming positive relationships, working in teams, dealing effectively with conflict', image: `${RC}resilient-child-camp_10.jpg`, imageAlt: 'Two campers toasting marshmallows together' },
  decisionMaking: { title: 'Responsible Decision-Making', text: 'Making ethical, constructive choices about personal and social behaviour', image: `${RC}resilient-child-camp_11.jpg`, imageAlt: 'A camper guiding a blindfolded friend along a path' },
  selfAwareness: { title: 'Self Awareness', text: 'Understand their own emotions, thoughts, and values — and how these influence their behaviour.', image: `${RC}resilient-child-camp_12.jpg`, imageAlt: 'Campers screen-printing a tote bag together' },
  campActivities: { title: 'Camp Activities', text: 'Where fun meets growth — learning life skills through play and group activities.', image: `${RC}resilient-child-camp_13.jpg`, imageAlt: 'Campers paddling a dragon boat on the river' },
};

/** Camp themes (Swiss Club). */
export const swissThemes = [
  {
    title: 'Thematic Learning',
    text: 'Spark curiosity and creativity through fun, hands-on learning. Each week explores a new topic such as space, continents or animals, blending educational discovery with exciting camp activities. It’s the perfect way to keep young minds active, engaged and having fun.',
    images: [{ src: 'swiss-club-holiday-camps/swiss-club_8.png', alt: 'Camper in safety goggles doing a science experiment' }],
    link: { label: 'Sample schedule', href: '/files/thematic-learning-sample-schedule.pdf' },
  },
  {
    title: 'Connections',
    text: 'Connections focuses on cultivating meaningful relationships and a sense of belonging. Through compassion projects, purposeful crafts, and bonding activities, individuals can explore ways to connect with others, nature, and themselves.',
    images: [{ src: 'swiss-club-holiday-camps/swiss-club_9.jpg', alt: 'Two campers dancing together outdoors' }],
    link: { label: 'Sample schedule', href: 'https://drive.google.com/drive/folders/1jKTw4Bhev5RlasA6lBlcLW-_jh3S9UJp?usp=sharing' },
  },
  {
    title: 'Lifeskills',
    text: 'Lifeskills is all about preparing kids to thrive in the real world. Through fun and hands-on experiences like teamwork, outdoor adventures, daily responsibilities, and entrepreneurial projects, they’ll build confidence, independence, and practical skills that will last a lifetime.',
    images: [{ src: 'swiss-club-holiday-camps/swiss-club_10.jpg', alt: 'Campers sliding down an inflatable water slide' }],
    link: { label: 'Sample schedule', href: 'https://drive.google.com/drive/folders/1jKTw4Bhev5RlasA6lBlcLW-_jh3S9UJp?usp=sharing' },
  },
];

/** Holiday Camps FAQ, word for word from the live page (answers were not in the content file). */
export const holidayFaqs = [
  { q: 'Can I register for multiple weeks, and are the camp themes repeated?', a: 'Yes, you can sign up for multiple weeks. Our camp themes rotate, and we also offer different seasonal camps for you to look out for.' },
  { q: 'For camps with sleepover, is participation in the sleepover mandatory, or is there an option to opt out?', a: 'Yes, the sleepover is optional. You can choose to have your child stay until later in the evening and arrange for pick-up at a time that works for you.' },
  { q: 'I’m planning to enroll in 4–5 weeks of camp, are there any discounts available?', a: 'Yes, we do! Please send us a WhatsApp message, +65 9797 0091 and we’ll be happy to assist you with the discount code.' },
  { q: 'Is there a half-day camp option available?', a: 'Yes, we offer a half-day camp for children aged 4 to 6 years old, running from 9:00am to 12:30pm, with lunch included. The cost is $480 per week.\nIf you’d like your child to join the field trip, there is a $90 top-up per day.' },
  { q: 'Can I register for 1, 2, 3, or 4 days instead of a full week?', a: 'We encourage campers to join for the full week so they can enjoy the complete experience. However, daily rates are available if needed.\n- 1 day – $200\n- 2 days – $360\n- 3 days – $500\n- 4 days – $650' },
  { q: 'Where will my children be going for the field trip?', a: 'The field trip destinations depend on the camp theme and the week. In the event of wet weather or other unforeseen circumstances, locations may be adjusted during the week. Rest assured, all changes are made with safety and enjoyment as our top priorities.\nHere’s a glimpse of some possible destinations:\n- Ages 4–6: KIDSTOP Science Centre, Marina Barrage, Botanic Gardens, Canopy Park @ Jewel, and more.\n- Ages 7–14: Lazarus Island, cycling at East Coast Park, Enabling Village, Sentosa, Railway Corridor, and more.' },
  { q: 'I would like to register for more than one child, how can I proceed?', a: 'You are required to submit registration individually for each child as we need information such as dietary requirements/allergies. Please watch this video to see how to do so on our booking platform: https://youtu.be/JH8HeUJetQ4' },
  { q: 'My children are 6 and 7 years old—can they be placed in the same group?', a: 'Yes, they can be together. You may register both for Camp River; your 7-year-old can join the younger age group, but your 6-year-old won’t be able to move up to the 7–9 age group.' },
];

/** NEW: extra parent questions, answers drawn only from facts on the site. For client approval. */
export const extraFaqs = [
  { q: 'What are the camp hours?', a: 'Camps run Monday to Friday, 9:00 am to 4:30 pm. Our office hours are Monday to Friday, 9:00 am – 4:30 pm.' },
  { q: 'Is lunch included?', a: 'Yes. Campers are served a packet of nutritious lunch daily, and snacks are provided twice a day. Our caterer offers regular, vegetarian, gluten-free, egg & dairy-free and seafood-free options.' },
  { q: 'My child has food allergies. Can you cater for them?', a: 'Please let us know about any special dietary requirements or allergies when you register. The Swiss Club kitchen is not nut-free, so if your child has a peanut allergy, please bring your own lunch or contact us for other arrangements.' },
  { q: 'Do you provide transport to camp?', a: 'Yes, through our transport partner MaxiCab Ride: shuttle bus pickup points from $60 per week, or direct two-way home pickup from $250 – $350 per week. Bookings and payments are made directly with MaxiCab Ride.' },
  { q: 'Can siblings attend camp together?', a: 'Yes. Siblings in the same age group join the same camp. A 7-year-old can join a younger sibling in Camp River (ages 4–6), but a 6-year-old cannot move up to the 7–9 age group. Register each child separately.' },
  { q: 'What is your refund or cancellation policy?', a: 'Please contact us on WhatsApp at +65 9797 0091 or email info@themindfulcamp.com about changes to a booking. Our full terms are shown at checkout on our booking platform.' },
];

export const parentFaqs = [
  { q: 'What are the best holiday camps for kids in Singapore?', a: 'Camp River is a 5-days fun and engaging holiday camp designed for kids from 4 to 6 years old! Camp River is the best holiday camp for your children to try new experiences, have fun, learn new skills and create memories in the company of new friends they meet!\nCamp Mountain is the best 5-days holiday camp for children from 7 to 9 years old! Camp Mountain is designed for kids to develop a deep connection with nature, cultivate strong connections with their peers, grow their existing skills and develop new interests!\nCamp Falcon is for older campers 10 - 14 years old looking for greater challenges. It focuses on leadership, independence, and building meaningful connections while exploring new activities and challenges.' },
  { q: 'How do I register my child for the Camp?', a: 'To add a second child follow these steps: https://youtu.be/JH8HeUJetQ4\n1. Choose desired Camp\n2. Fill in information about your first child\n3. Sign and submit\n4. Go back to the main booking page\n5. Select another week or desired camp\n6. At the top you\'ll see name of your registered child, press dropdown button and add student\n7. Fill in information for your second child and submit' },
  { q: 'I would like to register for more than one child, how can I proceed?', a: 'You are required to submit registration individually for each child as we need information such as dietary requirements/allergies. Please watch this video to see how to do so on our booking platform: https://youtu.be/JH8HeUJetQ4' },
  { q: 'Do you offer any returning camper / siblings discount?', a: 'For the purpose of streamlining our administration process, we have removed the returning camper/sibling discount until further notice. We hope to continue serving our community of Returning Campers and their families by hosting complimentary events throughout the year. Follow our socials @themindfulcamp.' },
  { q: 'Do you offer vegetarian/gluten-free meals?', a: 'Yes, we cater to vegetarian and gluten-free diets. However, please note that the club is not a nut-free kitchen, so if your child has peanut allergy, please bring your own lunch or contact us for other arrangements.' },
  { q: 'Can you support campers with special needs?', a: 'The needs of each child vary, so decisions are made on a case-by-case basis, depending on the level of support each child requires to enable them to participate in and enjoy activities at camp fully. If your child has special needs, please call us at +65 9797 0091 and discuss before you register.\nOur facilitators are not able to provide the same level of support as educational assistants or behaviour therapists.' },
  { q: 'My Interested Camp Dates are unavailable, how should I proceed?', a: 'Please register your interest with the desired camp date on our camp waitlist.' },
];
