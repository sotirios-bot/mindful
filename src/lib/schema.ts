// JSON-LD builders. All facts come from src/data/site.ts and src/data/camps.ts.
import { SITE_URL, site, locations, type LocationId } from '../data/site';
import { camps, type Camp } from '../data/camps';

const abs = (path: string) => new URL(path, SITE_URL).href;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const locId = (id: LocationId) => `${SITE_URL}/#location-${id}`;

const postalAddress = (id: LocationId) => ({
  '@type': 'PostalAddress',
  streetAddress: locations[id].street,
  postalCode: locations[id].postalCode,
  addressLocality: 'Singapore',
  addressCountry: 'SG',
});

export function organization(logoUrl: string) {
  return {
    '@type': ['Organization', 'EducationalOrganization'],
    '@id': ORG_ID,
    name: site.name,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: logoUrl },
    image: logoUrl,
    description: site.tagline,
    email: site.email,
    telephone: site.phoneE164,
    areaServed: { '@type': 'Country', name: 'Singapore' },
    sameAs: site.social.map((s) => s.url),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: site.phoneE164,
      email: site.email,
      availableLanguage: ['English', 'Chinese'],
      hoursAvailable: openingHours(),
    },
    location: (Object.keys(locations) as LocationId[]).map((id) => ({ '@id': locId(id) })),
  };
}

function openingHours() {
  return {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: site.openingHours.opens,
    closes: site.openingHours.closes,
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: site.name,
    publisher: { '@id': ORG_ID },
    inLanguage: ['en-SG', 'zh-Hans-SG'],
  };
}

/** One ChildCare (a LocalBusiness subtype) per campus. */
export function campusBusinesses(imageUrl?: string) {
  return (Object.keys(locations) as LocationId[]).map((id) => {
    const l = locations[id];
    return {
      '@type': 'ChildCare',
      '@id': locId(id),
      name: `${site.name} at ${l.shortName}`,
      url: abs(l.page),
      image: imageUrl,
      telephone: site.phoneE164,
      email: site.email,
      priceRange: '$$',
      address: postalAddress(id),
      ...(l.geo ? { geo: { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng } } : {}),
      hasMap: l.mapsUrl,
      openingHoursSpecification: openingHours(),
      parentOrganization: { '@id': ORG_ID },
    };
  });
}

const place = (id: LocationId) => ({ '@type': 'Place', name: locations[id].name, address: postalAddress(id) });

export function campCourse(c: Camp) {
  return {
    '@type': 'Course',
    '@id': `${abs(c.href.split('#')[0])}#course-${c.id}`,
    name: c.name,
    description: c.description,
    url: abs(c.href),
    provider: { '@id': ORG_ID },
    audience: { '@type': 'PeopleAudience', suggestedMinAge: c.ages.min, suggestedMaxAge: c.ages.max },
    timeRequired: 'P5D',
    offers: {
      '@type': 'Offer',
      category: '5-day camp',
      price: c.price,
      priceCurrency: 'SGD',
      url: c.bookingUrl,
    },
    hasCourseInstance: c.locations.map((id) => ({
      '@type': 'CourseInstance',
      courseMode: 'Onsite',
      courseWorkload: 'P5D',
      location: place(id),
    })),
  };
}

/** One Event per fixed camp week in camps.ts (none are published until the client supplies dates). */
export function campEvents(list: Camp[] = camps) {
  return list.flatMap((c) =>
    c.sessions.map((s) => ({
      '@type': 'Event',
      name: s.theme ? `${c.name}: ${s.theme}` : c.name,
      startDate: s.start,
      endDate: s.end,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: place(s.location),
      organizer: { '@id': ORG_ID },
      offers: { '@type': 'Offer', price: c.price, priceCurrency: 'SGD', url: s.bookingUrl ?? c.bookingUrl },
      audience: { '@type': 'PeopleAudience', suggestedMinAge: c.ages.min, suggestedMaxAge: c.ages.max },
    })),
  );
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** Real testimonials shown on the page. No AggregateRating. */
export function reviews(list: { author: string; body: string }[]) {
  return list.map((r) => ({
    '@type': 'Review',
    itemReviewed: { '@id': ORG_ID },
    author: { '@type': 'Person', name: r.author },
    reviewBody: r.body,
  }));
}

export function graph(nodes: unknown[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function webPage(opts: { path: string; name: string; description: string; dateModified?: string; lang?: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: opts.lang ?? 'en-SG',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}
