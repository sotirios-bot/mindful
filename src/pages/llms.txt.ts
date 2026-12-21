// /llms.txt: a short, plain-text map of the site for AI assistants and answer engines (llmstxt.org format).
import type { APIRoute } from 'astro';
import { camps, formatSGD } from '../data/camps';
import { BOOKING_URL, SITE_URL, locations, pages, site } from '../data/site';

export const prerender = true;

const u = (path: string) => new URL(encodeURI(path), SITE_URL).href;

export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} runs holiday camps in Singapore for children aged 4–14, blending outdoor adventure, play and social-emotional learning (SEL). Camps run Monday to Friday, 9:00 am – 4:30 pm, at Swiss Club and Dulwich College (Singapore), from $750 a week with lunch and snacks included.`,
    '',
    `- Booking (ClassCard): ${BOOKING_URL}`,
    `- WhatsApp: ${site.phoneDisplay} (${site.whatsappUrl})`,
    `- Email: ${site.email}`,
    `- Full text of every page: ${u('/llms-full.txt')}`,
    '',
    '## Camps',
    '',
    ...camps.map((c) => `- [${c.name}](${u(c.href)}): ages ${c.ages.min}–${c.ages.max}, ${c.priceFrom ? 'from ' : ''}${formatSGD(c.price)} for 5 days, ${c.locations.map((l) => locations[l].name).join(' and ')}. ${c.description}`),
    '',
    '## Pages',
    '',
    `- [Holiday Camps (Oct–Dec)](${u(pages.holidayCamps)}): every camp this season, dates, fees, lunch, transport and FAQs`,
    `- [Camps at Swiss Club](${u(pages.swissClub)}): camps, sample schedule and themes at 36 Swiss Club Road, Singapore 288139`,
    `- [Camps at Dulwich College (Singapore)](${u(pages.dulwich)}): camps, themes and schedule at 71 Bukit Batok West Avenue 8, Singapore 658966`,
    `- [Sports Camp](${u(pages.multiSports)}): Football Adventure Camp, Camp Olympia (swim + tennis) and Swim Camp`,
    `- [Resilient Child Camp](${u(pages.resilientChildCamp)}): 5-day SEL holiday camp, ages 7–12`,
    `- [The Resilient Child Program](${u(pages.resilientChild)}): 10-week Saturday SEL and brain-training programme, ages 7–12`,
    `- [Parent Info](${u(pages.parentInfo)}): rates, MaxiCab transport, lunch and dietary needs, reviews and FAQs`,
    `- [About Us](${u(pages.aboutUs)}): story, values, team, CSR and partners`,
    `- [Contact](${u(pages.contact)}): WhatsApp, email, opening hours and campsite addresses`,
    '',
    '## 中文 (Simplified Chinese)',
    '',
    `- Every page is also available in Simplified Chinese under ${u('/zh')} (for example ${u('/zh/parent-info')}).`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
