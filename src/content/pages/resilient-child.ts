// The Resilient Child 10-week SEL programme (term time). Body copy word for word from content/page_08_resilient-child.md
// unless marked NEW (new copy is listed in CHANGES.md for client approval).

export const resilientChild = {
  // NEW
  meta: {
    title: 'The Resilient Child: 10-Week SEL Programme, Ages 7–12',
    description:
      'A 10-week Saturday social-emotional learning (SEL) and brain-training programme for ages 7–12 at Swiss Club, Singapore. 10 sessions for $750.',
  },
  ogImageAlt: 'Three children sitting together on a bench',
  crumbs: { home: 'Home', page: 'Resilient Child Program' },
  hero: {
    imageAlt: 'Three children sitting together on a bench, with the Brain Training badge',
    title: 'The Resilient Child',
    titleLine2: '10-week Programme',
    register: 'Register now',
  },
  // NEW
  answer: {
    text: 'The Resilient Child is a 10-week social-emotional learning (SEL) programme for children aged 7–12, held on Saturday mornings (9:00–10:30 am) at Swiss Club, Singapore. It combines SEL skills with brain-training exercises, and costs $750 for 10 sessions.',
    facts: [
      { label: 'Ages', value: '7 - 12' },
      { label: 'When', value: 'Saturdays, 9.00 am - 10.30 am' },
      { label: 'Length', value: '10 sessions' },
      { label: 'Fee', value: '$750' },
      { label: 'Location', value: '36 Swiss Club Road, Singapore' },
    ],
  },
  sel: {
    title: 'What is SEL and why does it matter?',
    intro: 'Think of a young person you care about.',
    question: 'What qualities will help them grow into their best self and build a meaningful, capable life?',
    paragraphs: [
      'Most likely, you’re thinking of skills like managing emotions, staying motivated, communicating effectively, forming strong, healthy relationships and solving problems with others.',
      'These are the heart of Social and Emotional Learning (SEL) - the everyday skills that shape how we think, act, show up and relate to others.',
      'There isn’t a one-size-fits-all approach or a quick fix.',
      'SEL works best when schools, families, and communities work together.',
    ],
    register: 'Register now',
    imageAlt: 'A girl concentrating on a drawing, with the Social Emotion badge',
  },
  intake: {
    title: 'Upcoming Intake 2026',
    subtitle: 'March - May 2026 (Saturdays) · 10 sessions for $750',
    datesTitle: 'Dates',
    dates: ['March 28', 'April 11, 18, 25'],
    datesNote: '(4th Good Friday Weekend no session)',
    datesAfter: ['May 2, 9, 16, 23, 30', 'June 6'],
    details: [
      { term: 'Ages:', value: '7 - 12' },
      { term: 'Time:', value: '9.00 am - 10.30 am' },
      { term: 'Location:', value: '36 Swiss Club, Singapore.' },
    ],
    // NEW: the listed dates have passed
    passed: { before: 'These dates have passed. For the next intake, ', whatsapp: 'WhatsApp us', or: ' or ', contact: 'send us a message', after: '.' },
    register: 'Register now',
  },
  brain: {
    imageAlt: 'A girl balancing on one leg on a wobble board during brain training',
    title: 'Brain Training',
    text: "We need a well-developed brain to effectively execute SEL skills. That's where the brain enhancing exercise approach comes in. We strengthen brain connectivity through a combination of physical and cognitive activities. By enhancing the brain's efficiency, children can better apply their SEL skills in everyday life.",
    register: 'Register now',
  },
  different: {
    title: 'What makes this programme different?',
    note: { before: 'Prefer a holiday option? Try the 5-day ', link: 'Resilient Child Camp', after: '.' },
  },
};

export type ResilientChildContent = typeof resilientChild;
