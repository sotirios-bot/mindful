// About Us copy. Body copy word for word from content/page_10_about-us.md unless marked NEW;
// team names and roles from the live page.

export const aboutUs = {
  // NEW
  meta: {
    title: 'About The Mindful Camp: Our Story, Team & Values',
    description:
      'Singapore’s first social-emotional learning camp: how The Mindful Camp grew from a playgroup, our trained team, our CSR projects and partners.',
  },
  crumbs: { home: 'Home', page: 'About Us' },
  ogImageAlt: 'A camp facilitator leading a circle of young campers',
  hero: {
    imageAlt: 'A smiling facilitator sitting in a circle with young campers in the sports hall',
    title: 'The Mindful Camp began as a simple playgroup, nurturing carefree childhoods.',
    lead: ["We've grown, but our heart and values remain the same - where every child feels at home..."],
  },
  // NEW
  answer: {
    text: 'The Mindful Camp is Singapore’s first social-emotional learning (SEL) camp. It began as a simple playgroup and now runs holiday camps for children aged 4–14 at Swiss Club and Dulwich College (Singapore), with ACA-certified practices, background-checked and first-aid certified staff, and a structured curriculum.',
    facts: [
      { label: 'Founded as', value: 'A simple playgroup' },
      { label: 'Focus', value: 'Social-emotional learning and life skills through camp' },
      { label: 'Team', value: 'Background-checked, first-aid certified, safeguarding trained' },
      { label: 'Locations', value: 'Swiss Club and Dulwich College (Singapore)' },
    ],
  },
  story: {
    imageAlt: 'A facilitator cheering on a camper stacking cups',
    title: 'Our "Why"',
    backgroundTitle: 'Background',
    background:
      'The Mindful Camp is Singapore’s first social-emotional learning camp, offering ACA-certified practices, rigorously trained staff, a structured curriculum, and modern facilities surrounded by lush greenery - creating an ideal environment where children develop essential life skills while enjoying nature in the city.',
    whyTitle: 'Why we do what we do...',
    why: [
      'Most camp providers know what they do, and how they do it.',
      'But what sets a mediocre camp apart from a great one - is knowing, and leading from the “WHY”.',
    ],
    whyBold: 'Everything we do starts with our WHY.',
    whyAfter:
      'We believe camp is not just mindless play - it is a powerful environment to learn Life Skills that stay with children long after the campfire has ended.',
  },
  trust: {
    title: 'Trained to Care,',
    line2: 'Committed to Excellence',
    intro: 'Because every experience shapes childhood',
    items: ['Safeguarding Trained', 'Background Checked', 'Structured Curriculum', 'Top-Notch Facilities'],
  },
  team: {
    title: 'Meet The Mindful Family.',
    intro:
      'We’re a fun, caring, and enthusiastic team that believes in the power of connection. What anchors us is a culture of care and belonging - our facilitators are dedicated to building strong, trusting relationships that help children thrive. All team members are background-checked, first-aid certified, and trained to deliver clear, consistent programmes rooted in our values.',
    // Order matches the photos about-us_7.png … about-us_25.png.
    members: [
      { name: 'Dawn', role: 'Camp Director' }, { name: 'Dini', role: 'Camp Manager' }, { name: 'Hara', role: 'Camp Manager' },
      { name: 'Shaheen Van Der Schyff', role: 'Camp Leader' }, { name: 'Ruth', role: 'Camp Leader' }, { name: 'Sophie', role: 'Camp Leader' },
      { name: 'Sonia', role: 'Camp Leader' }, { name: 'Dyllis', role: 'Camp Facilitator' }, { name: 'Nab', role: 'Senior Camp Facilitator' },
      { name: 'Aidee', role: 'Camp Facilitator' }, { name: 'Oscar', role: 'Camp Facilitator' }, { name: 'Xin Ru', role: 'Camp Facilitator' },
      { name: 'ShiHui', role: 'Camp Facilitator' }, { name: 'Hillerie', role: 'Camp Facilitator' }, { name: 'Kendrick', role: 'Camp Facilitator' },
      { name: 'Dian', role: 'Camp Facilitator' }, { name: 'Allyssa', role: 'Camp Facilitator' }, { name: 'Bernice', role: 'Camp Facilitator' },
      { name: 'Erica', role: 'Camp Facilitator' },
    ] as { name: string; role: string }[],
  },
  join: {
    imageAlts: ['Facilitators dancing with pom-poms at camp', 'Facilitators cheering with blue pom-poms'],
    title: 'Join Us',
    body: [
      'We are always on the lookout for passionate, caring, and responsible individuals who share our values to join our vibrant and supportive team.',
      "Whether you're interested in becoming a Camp Counsellor, Camp Facilitator, exploring a Summer Internship, or collaborating with us, we’d love to hear from you.",
    ],
    button: 'Join the heartbeat of camp',
  },
  csr: {
    title: 'Our CSR',
    cambodia: {
      imageAlt: 'Campers handing over donations for the Cambodia project',
      title: 'Cambodia Project',
      body: [
        'Our creative campers and their generous parents raised funds to support the vital work of Touch A Life – Cambodia, an organisation that provides meals and support to disadvantaged children in Siem Reap.',
        'As an organisation with care being our core value....',
      ],
    },
    iftar: {
      imageAlt: 'Volunteers serving food at the Sponsor-An-Iftar meal',
      title: 'Sponsor-An-Iftar',
      subtitle: '(Meal Distribution)',
      body: 'TMC hosted games & sponsored meals. A gathering that brings families together, more than just food distribution. A dine‑in event where families break fast in warmth and inclusivity, sharing connection, fellowship, and enjoying games beyond simply handing out meals.',
    },
  },
  partners: {
    title: 'Our Valued Partners',
    listLabel: 'Our valued partners',
    // Order matches the logos about-us_30.png … about-us_33.png.
    alts: ['Swiss Club Singapore', 'Dulwich College (Singapore)', 'Seletar Country Club', 'Cosmo United Football Academy'],
  },
};

export type AboutUsContent = typeof aboutUs;
