// Header mega menu, mobile drawer and footer link lists, in English and Chinese. Camp items come from camps.ts.
// Chinese labels are a NEW translation awaiting review (see CHANGES.md).
import type { Camp } from './camps';
import { BOOKING_URL, site, pages } from './site';
import { campsFor, locationsFor } from '../i18n/data';
import { lp, type Lang } from '../i18n';
import { ui } from '../i18n/ui';
import { formatSGD } from './camps';
import type { LineIcon } from './icons';

export interface MenuItem {
  title: string;
  description?: string;
  /** Small facts line under the description (camps: age · days · from price). */
  meta?: string;
  href: string;
  icon: LineIcon;
  badge?: string;
  highlight?: boolean;
  external?: boolean;
}
export interface MenuGroup {
  label: string;
  items: MenuItem[];
}
export interface MenuStrip {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
  external?: boolean;
}
export interface MegaMenu {
  id: string;
  label: string;
  /** Wide two-column panel or a narrow single-column one. */
  groups: MenuGroup[];
  strip?: MenuStrip;
}
export interface PlainLink {
  id: string;
  label: string;
  href: string;
  lang?: string;
}
export type NavEntry = MegaMenu | PlainLink;
export const isMega = (e: NavEntry): e is MegaMenu => 'groups' in e;

const T = {
  en: {
    camps: 'Camps', byAge: 'By age', programmes: 'Programmes',
    campsStrip: { title: 'Oct–Dec holiday camps', text: 'See all dates and camp packs', linkLabel: 'View holiday camps' },
    locations: 'Locations', planVisit: 'Plan your visit',
    swissDesc: 'Lush greenery, open studios', dulwichDesc: 'Modern campus, top facilities',
    transport: 'Transport & shuttle', transportDesc: 'MaxiCab pickup', map: 'Campsite map', mapDesc: 'Both campuses on the map',
    sel: 'SEL Program', selGroup: 'Social-emotional learning',
    rcp: 'Resilient Child Program', rcpDesc: '10-session SEL programme',
    rcc: 'Resilient Child Camp', rccDesc: '5-day SEL holiday camp, ages 7–12',
    whatSel: 'What is SEL?', whatSelDesc: 'Why social-emotional learning matters',
    selStrip: { title: 'Upcoming intake 2026', text: '10 sessions for $750', linkLabel: 'See the intake' },
    parents: 'Parents', parentGroup: 'Parent info',
    parentInfo: 'Parent Info', parentInfoDesc: 'Everything you need before camp',
    rates: 'Rates', ratesDesc: '5-day camps and multi-sport fees',
    transportShort: 'Transport', transportShortDesc: 'MaxiCab shuttle and home pickup',
    lunch: 'Lunch & dietary needs', lunchDesc: 'Daily lunch, two snacks, special diets',
    faq: 'FAQ', faqDesc: 'Quick answers for parents', reviews: 'Reviews', reviewsDesc: 'What parents and campers say',
    parentStrip: { title: 'Questions?', text: `WhatsApp us on ${site.phoneDisplay}`, linkLabel: 'WhatsApp us' },
    about: 'About', aboutGroup: 'About us',
    story: 'Our story', storyDesc: 'From playgroup to holiday camp', team: 'Our team', teamDesc: 'Meet The Mindful Family',
    join: 'Join us', joinDesc: 'Work with us at camp', csr: 'CSR', csrDesc: 'Cambodia Project, Sponsor-An-Iftar',
    partners: 'Partners', partnersDesc: 'Our valued partners',
    contact: 'Contact',
    contactGroup: 'Get in touch',
    wa: 'WhatsApp', waDesc: `Chat with us on ${site.phoneDisplay}`,
    email: 'Email', emailDesc: site.email,
    book: 'Book directly', bookDesc: 'Choose your camp and dates on ClassCard',
    contactStrip: { title: 'Contact page', text: 'Opening hours, campus maps and our message form', linkLabel: 'Go to Contact' },
    register: 'Register now',
    f: {
      camps: 'Camps', holiday: 'Holiday Camps (Oct–Dec)', sports: 'Sports camps', multi: 'Multi-Sports Camps',
      locParents: 'Locations & parents', swiss: 'Swiss Club Camps', dulwich: 'Dulwich College Camps',
      parentInfo: 'Parent Info', rates: 'Rates', transport: 'Transport', lunch: 'Lunch', faq: 'FAQ',
      company: 'Company', about: 'About Us', team: 'Our Team', join: 'Join Us', csr: 'CSR', partners: 'Partners', contact: 'Contact',
    },
  },
  zh: {
    camps: '营地', byAge: '按年龄', programmes: '特色课程',
    campsStrip: { title: '10–12月假期营', text: '查看所有日期和营地简介', linkLabel: '查看假期营' },
    locations: '地点', planVisit: '出行信息',
    swissDesc: '绿意盎然，开放式活动室', dulwichDesc: '现代化校园，一流设施',
    transport: '交通与接驳', transportDesc: 'MaxiCab 接送', map: '营地地图', mapDesc: '两个校区的位置',
    sel: 'SEL 课程', selGroup: '社交情绪学习',
    rcp: 'Resilient Child 成长课程', rcpDesc: '10节社交情绪学习课程',
    rcc: '成长营 Resilient Child Camp', rccDesc: '5天社交情绪学习假期营，7–12岁',
    whatSel: '什么是 SEL？', whatSelDesc: '社交情绪学习为什么重要',
    selStrip: { title: '2026年招生', text: '10节课 $750', linkLabel: '查看招生信息' },
    parents: '家长', parentGroup: '家长须知',
    parentInfo: '家长须知', parentInfoDesc: '入营前需要了解的一切',
    rates: '费用', ratesDesc: '5天营地和多项运动营费用',
    transportShort: '交通', transportShortDesc: 'MaxiCab 接驳和上门接送',
    lunch: '午餐与饮食需求', lunchDesc: '每日午餐、两次点心、特殊饮食',
    faq: '常见问题', faqDesc: '为家长快速解答', reviews: '评价', reviewsDesc: '家长和营员的评价',
    parentStrip: { title: '有疑问？', text: `WhatsApp 联系我们：${site.phoneDisplay}`, linkLabel: 'WhatsApp 联系我们' },
    about: '关于我们', aboutGroup: '关于我们',
    story: '我们的故事', storyDesc: '从幼儿游戏班到假期营', team: '我们的团队', teamDesc: '认识 The Mindful 大家庭',
    join: '加入我们', joinDesc: '和我们一起在营地工作', csr: '社会责任', csrDesc: '柬埔寨项目、Sponsor-An-Iftar',
    partners: '合作伙伴', partnersDesc: '我们重要的合作伙伴',
    contact: '联系我们',
    contactGroup: '联系方式',
    wa: 'WhatsApp', waDesc: `WhatsApp 联系我们：${site.phoneDisplay}`,
    email: '电子邮件', emailDesc: site.email,
    book: '直接预订', bookDesc: '在 ClassCard 选择营地和日期',
    contactStrip: { title: '联系我们页面', text: '营业时间、校区地图和留言表单', linkLabel: '前往联系页面' },
    register: '立即报名',
    f: {
      camps: '营地', holiday: '假期营（10–12月）', sports: '运动营', multi: '多项运动营',
      locParents: '地点与家长', swiss: '瑞士俱乐部营地', dulwich: '德威国际营地',
      parentInfo: '家长须知', rates: '费用', transport: '交通', lunch: '午餐', faq: '常见问题',
      company: '公司', about: '关于我们', team: '我们的团队', join: '加入我们', csr: '社会责任', partners: '合作伙伴', contact: '联系我们',
    },
  },
};

const campItem = (c: Camp, lang: Lang): MenuItem => ({
  title: c.name,
  description: c.menuBlurb,
  meta: `${ui[lang].campAges(c.ages.min, c.ages.max)} · ${ui[lang].campDaysFrom(c.days, formatSGD(c.price))}`,
  href: lp(c.href, lang),
  icon: c.icon,
  badge: c.badge,
  highlight: Boolean(c.badge),
});

const programmeOrder = ['football', 'olympia', 'swim', 'mindful-academy', 'resilient-child-camp'];

export function navFor(lang: Lang) {
  const t = T[lang];
  const camps = campsFor(lang);
  const locations = locationsFor(lang);
  const L = (href: string) => lp(href, lang);
  const byAge = camps.filter((c) => c.menuGroup === 'age');
  const programmes = programmeOrder.map((id) => camps.find((c) => c.id === id)!);
  const campLink = (id: string) => {
    const c = camps.find((c) => c.id === id)!;
    return { label: c.name, href: L(c.href) };
  };

  const mainNav: NavEntry[] = [
    {
      id: 'camps',
      label: t.camps,
      groups: [
        { label: t.byAge, items: byAge.map((c) => campItem(c, lang)) },
        { label: t.programmes, items: programmes.map((c) => campItem(c, lang)) },
      ],
      strip: { ...t.campsStrip, href: L(pages.holidayCamps) },
    },
    {
      id: 'locations',
      label: t.locations,
      groups: [
        {
          label: t.locations,
          items: [
            { title: locations['swiss-club'].shortName, description: t.swissDesc, href: L(pages.swissClub), icon: 'leaf' },
            { title: locations.dulwich.name, description: t.dulwichDesc, href: L(pages.dulwich), icon: 'map-pin' },
          ],
        },
        {
          label: t.planVisit,
          items: [
            { title: t.transport, description: t.transportDesc, href: L(`${pages.parentInfo}#transport`), icon: 'bus' },
            { title: t.map, description: t.mapDesc, href: L(`${pages.contact}#location`), icon: 'map' },
          ],
        },
      ],
    },
    {
      id: 'sel',
      label: t.sel,
      groups: [
        {
          label: t.selGroup,
          items: [
            { title: t.rcp, description: t.rcpDesc, href: L(pages.resilientChild), icon: 'brain' },
            { title: t.rcc, description: t.rccDesc, href: L(pages.resilientChildCamp), icon: 'heart-handshake' },
            { title: t.whatSel, description: t.whatSelDesc, href: L(`${pages.resilientChild}#what-is-sel`), icon: 'info' },
          ],
        },
      ],
      strip: { ...t.selStrip, href: L(`${pages.resilientChild}#intake`) },
    },
    {
      id: 'parents',
      label: t.parents,
      groups: [
        {
          label: t.parentGroup,
          items: [
            { title: t.parentInfo, description: t.parentInfoDesc, href: L(pages.parentInfo), icon: 'info' },
            { title: t.rates, description: t.ratesDesc, href: L(`${pages.parentInfo}#rates`), icon: 'wallet' },
            { title: t.transportShort, description: t.transportShortDesc, href: L(`${pages.parentInfo}#transport`), icon: 'bus' },
            { title: t.lunch, description: t.lunchDesc, href: L(`${pages.parentInfo}#lunch`), icon: 'utensils' },
            { title: t.faq, description: t.faqDesc, href: L(`${pages.parentInfo}#faq`), icon: 'circle-help' },
            { title: t.reviews, description: t.reviewsDesc, href: L(`${pages.parentInfo}#reviews`), icon: 'star' },
          ],
        },
      ],
      strip: { ...t.parentStrip, href: site.whatsappUrl, external: true },
    },
    {
      id: 'about',
      label: t.about,
      groups: [
        {
          label: t.aboutGroup,
          items: [
            { title: t.story, description: t.storyDesc, href: L(`${pages.aboutUs}#story`), icon: 'sparkles' },
            { title: t.team, description: t.teamDesc, href: L(`${pages.aboutUs}#team`), icon: 'users' },
            { title: t.join, description: t.joinDesc, href: L(`${pages.aboutUs}#join-us`), icon: 'briefcase' },
            { title: t.csr, description: t.csrDesc, href: L(`${pages.aboutUs}#csr`), icon: 'globe' },
            { title: t.partners, description: t.partnersDesc, href: L(`${pages.aboutUs}#partners`), icon: 'handshake' },
          ],
        },
      ],
    },
    {
      id: 'contact',
      label: t.contact,
      groups: [
        {
          label: t.contactGroup,
          items: [
            { title: t.wa, description: t.waDesc, href: site.whatsappUrl, icon: 'message-circle', external: true },
            { title: t.email, description: t.emailDesc, href: `mailto:${site.email}`, icon: 'mail' },
            { title: t.book, description: t.bookDesc, href: BOOKING_URL, icon: 'calendar-check', external: true },
          ],
        },
      ],
      strip: { ...t.contactStrip, href: L(pages.contact) },
    },
  ];

  const f = t.f;
  const footerColumns: { title: string; links: { label: string; href: string; lang?: string }[] }[] = [
    {
      title: f.camps,
      links: [
        { label: f.holiday, href: L(pages.holidayCamps) },
        ...['camp-river', 'camp-mountain', 'camp-falcon', 'adventure-overnight', 'mindful-academy', 'resilient-child-camp'].map(campLink),
      ],
    },
    { title: f.sports, links: [{ label: f.multi, href: L(pages.multiSports) }, ...['football', 'olympia', 'swim'].map(campLink)] },
    {
      title: f.locParents,
      links: [
        { label: f.swiss, href: L(pages.swissClub) },
        { label: f.dulwich, href: L(pages.dulwich) },
        { label: f.parentInfo, href: L(pages.parentInfo) },
        { label: f.rates, href: L(`${pages.parentInfo}#rates`) },
        { label: f.transport, href: L(`${pages.parentInfo}#transport`) },
        { label: f.lunch, href: L(`${pages.parentInfo}#lunch`) },
        { label: f.faq, href: L(`${pages.parentInfo}#faq`) },
      ],
    },
    {
      title: f.company,
      links: [
        { label: f.about, href: L(pages.aboutUs) },
        { label: f.team, href: L(`${pages.aboutUs}#team`) },
        { label: f.join, href: L(`${pages.aboutUs}#join-us`) },
        { label: f.csr, href: L(`${pages.aboutUs}#csr`) },
        { label: f.partners, href: L(`${pages.aboutUs}#partners`) },
        { label: f.contact, href: L(pages.contact) },
      ],
    },
  ];

  return { mainNav, footerColumns, registerCta: { label: t.register, href: BOOKING_URL } };
}
