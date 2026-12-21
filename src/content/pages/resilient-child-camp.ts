// The Resilient Child Camp (ages 7–12). Body copy word for word from content/page_03_resilient-child-camp.md
// unless marked NEW (new copy is listed in CHANGES.md for client approval).

export const resilientChildCamp = {
  // NEW
  meta: {
    title: 'Resilient Child Camp Singapore: SEL Camp, Ages 7–12',
    description:
      'A 5-day social-emotional learning (SEL) holiday camp at Swiss Club for ages 7–12: flexible thinking, problem-solving and mindfulness, $750.',
  },
  ogImageAlt: 'Two girls dancing together at the Resilient Child Camp',
  crumbs: { home: 'Home', holidayCamps: 'Holiday Camps', page: 'Resilient Child Camp' },
  hero: {
    imageAlt: 'Three Resilient Child campers laughing together',
    title: 'The Resilient Child',
    titleLine2: 'Camp',
    lead: ['Ages: 7 - 12', 'Time: 9.00 am - 4.30 pm', 'Location: 36 Swiss Club, Singapore', 'Next Camps: November / December'],
    register: 'Register now',
  },
  // NEW
  answer: {
    text: 'The Resilient Child Camp is a 5-day social-emotional learning (SEL) holiday camp in Singapore for children aged 7–12. Mornings are guided SEL sessions; afternoons put the skills into practice through outdoor games and mindfulness. It runs 9:00 am – 4:30 pm at Swiss Club, and costs $750 for the week.',
    facts: [
      { label: 'Ages', value: '7 - 12' },
      { label: 'Time', value: '9.00 am - 4.30 pm' },
      { label: 'Location', value: '36 Swiss Club Road, Singapore' },
      { label: 'Next camps', value: 'November / December' },
      { label: 'Nov/Dec skills', value: 'Flexible Thinking and Social Problem-Solving' },
      { label: 'Fee', value: '$750 for 5 days' },
    ],
  },
  sel: {
    imageAlt: 'Campers in matching T-shirts sitting together in the camp studio',
    title: 'What is Social-Emotional Learning?',
    intro: 'Think of a young person you care about.',
    question: 'What qualities will help them grow into their best self and build a meaningful, capable life?',
    paragraphs: [
      'Most likely, you’re thinking of skills like managing emotions, staying motivated, communicating effectively, forming strong, healthy relationships and solving problems with others.',
      'These are the heart of Social and Emotional Learning (SEL) - the everyday skills that shape how we think, act, show up and relate to others.',
      'There isn’t a one-size-fits-all approach or a quick fix.',
      'SEL works best when schools, families, and communities work together.',
    ],
    liveIt: {
      before: 'At The Mindful Camp, we don’t just talk about SEL - ',
      strong: 'we live it.',
      after: ' Children explore these skills through play, teamwork, and real-life experiences.',
    },
    register: 'Register here',
  },
  skills: {
    title: 'Nov/Dec SEL Skills',
    leadLine1: 'This term, our Resilient Child Camp dives into 2 skills every child needs:',
    leadLine2: 'how to think on your feet, and how to work things out with others.',
    flexible: {
      title: 'Flexible Thinking',
      paragraphs: [
        "Plans change. Rules shift. The first idea doesn't always work.",
        'We help campers move from a "stuck brain" to a "flexible brain" - learning to pause, spot other options, and try a new approach instead of giving up or melting down.',
        'Through games, challenges and real in-the-moment problem-solving, campers build the mental agility to handle better whatever camp - and life - throws at them.',
      ],
    },
    social: {
      title: 'Social Problem-Solving',
      paragraphs: [
        'Friendships get messy. Disagreements happen. What matters is what children do next. This week takes everything from flexible thinking and applies it to the trickiest terrain of all - other people.',
        "Campers learn to read a situation, see it from someone else's side, say what they need, find a way through, and repair things when they go sideways.",
      ],
    },
    curriculum: 'Download Nov/Dec Curriculum (PDF)',
  },
  about: {
    title: 'What is The Resilient Child Camp?',
    paragraphs: [
      'The Resilient Child Camp is a camp for kids aged 7–12.',
      'Each season at The Resilient Child Camp, we focus on one core competencies of Social-Emotional Learning (SEL).',
      'Mornings are centered around guided group sessions and hands-on SEL activities. Campers will learn about emotions (Self-Awareness), how to manage challenges calmly and confidently (Self-Management), and develop empathy and respect for others (Social Awareness).',
    ],
    objectivesTitle: 'Key Learning Objectives',
    objectives: ['Understand emotions and self-awareness', 'Build empathy and social connections', 'Make responsible and confident decisions'],
    register: 'Register here',
    wheelAlt:
      'Social and Emotional Learning wheel: Self-Management, Self-Awareness, Responsible Decision-Making, Relationship Skills and Social Awareness',
  },
  mindful: {
    imageAlt: 'Campers walking together under a long stretch of fabric in a teamwork game',
    title: 'Fun and mindfulness practices',
    paragraphs: [
      "In the afternoons, we bring these SEL lessons to life through outdoor activities and games. Campers will practice the skills they've learned in real-life situations - whether it's teamwork, communication, problem-solving, or responsible decision-making - while helping campers appreciate the importance of an active, healthy lifestyle for both body and mind.",
      'Our signature approach also weaves mindfulness practices, building calm confidence that supports emotional growth and wellbeing long after camp ends.',
    ],
    register: 'Register now',
  },
  different: {
    title: 'What makes the Resilient Child Camp different?',
    note: { before: 'Looking for SEL support during term time? See our ', link: 'Resilient Child Program', after: '.' },
  },
};

export type ResilientChildCampContent = typeof resilientChildCamp;
