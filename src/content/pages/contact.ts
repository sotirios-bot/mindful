// Contact page copy. Body copy word for word from content/page_11_contact.md unless marked NEW.
// `script` holds the form's client-side messages; it is passed to the browser as JSON (data-i18n).
import { site } from '../../data/site';

export const contact = {
  // NEW
  meta: {
    title: 'Contact The Mindful Camp | Holiday Camps Singapore',
    description:
      'Message The Mindful Camp or WhatsApp +65 9797 0091 (Mon–Fri, 9:00 am – 4:30 pm). Camps at Swiss Club and Dulwich College (Singapore).',
  },
  crumbs: { home: 'Home', page: 'Contact' },
  ogImageAlt: 'Campers and facilitators at The Mindful Camp',
  hero: {
    imageAlt: 'Campers and facilitators smiling together at camp',
    title: 'Contact The Mindful Camp',
    lead: ['We would love to hear from you!'],
  },
  // NEW
  answer: {
    text: 'The quickest way to reach The Mindful Camp is WhatsApp on +65 9797 0091 (WhatsApp only) or email info@themindfulcamp.com. The team replies Monday to Friday, 9:00 am – 4:30 pm. You can also send a message with the form on this page.',
    facts: [
      { label: 'WhatsApp', value: '+65 9797 0091 (WhatsApp only)' },
      { label: 'Email', value: site.email },
      { label: 'Opening hours', value: 'Monday - Friday, 9:00 am – 4:30 pm' },
      { label: 'Campsites', value: 'Swiss Club Singapore; Dulwich College (Singapore)' },
    ],
  },
  form: {
    title: 'Drop us a message',
    required: 'All fields are required.',
    noscriptBefore: 'This form needs JavaScript. You can also ',
    noscriptWhatsapp: (phone: string) => `WhatsApp us on ${phone}`,
    noscriptMiddle: ' or email ',
    noscriptAfter: '.',
    labels: { name: 'Your name', email: 'Email', whatsapp: 'WhatsApp number', childAge: "Child's age", message: 'Message' },
    hints: {
      whatsapp: 'Include the country code, e.g. +65 9123 4567',
      childAge: 'For more than one child, list each age, e.g. 6 and 9',
    },
    honeypot: 'Company (leave blank)',
    submit: 'Send message',
    replyHours: 'We reply Monday – Friday, 9:00 am – 4:30 pm.',
  },
  // Client-side form messages. {wa} is replaced with the WhatsApp link.
  script: {
    messages: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address, like name@example.com.',
      whatsapp: 'Please enter a valid phone number, like +65 9123 4567.',
      childAge: "Please enter your child's age.",
      message: 'Please enter a message.',
    },
    sending: 'Sending…',
    send: 'Send message',
    failed: 'Sorry, your message could not be sent.',
    waLink: `WhatsApp us on ${site.phoneDisplay}`,
    newTab: ' (opens in a new tab)',
    retry: ' Please try again, or {wa}.',
    offline: ' Please check your connection and try again, or {wa}.',
    /** Translations of the English messages /api/contact returns (empty = show them as sent). */
    server: {} as Record<string, string>,
    /** Template for the API's "Please keep this under N characters." ({n}); empty = show as sent. */
    serverLimit: '',
  },
  aside: {
    label: 'Contact details',
    hoursTitle: 'Opening Hours',
    days: 'Monday - Friday',
    hours: '9:00 am – 4:30 pm',
    contactTitle: 'Contact Us',
    whatsapp: '+(65) 9797-0091 (WhatsApp only)',
    newTab: ' (opens in a new tab)',
    bookTitle: 'The best holiday camp in Singapore is one click away!',
    book: 'Register now',
    parentInfo: 'Read Parent Info: rates, transport, lunch and FAQs',
  },
  location: {
    title: 'Campsite Location',
    mapTitle: (name: string) => `Map of ${name}`,
    showMap: 'Show map',
    mapNote: 'Loads Google Maps, which may set cookies.',
    directions: 'Get directions',
    directionsLabel: (name: string) => `Get directions: ${name}`,
    campsHere: 'Camps here',
    campsHereLabel: (name: string) => `Camps here: ${name}`,
    sites: [
      { id: 'swiss-club' as const, name: 'Swiss Club Singapore', lines: ['36 Swiss Club,', 'Singapore 288139'] },
      { id: 'dulwich' as const, name: 'Dulwich College (Singapore)', lines: ['71 Bukit Batok West Avenue 8, Singapore, 658966'] },
    ],
  },
};

export type ContactContent = typeof contact;
export type ContactScriptText = ContactContent['script'];
