// Camps and locations in the page language. Numbers, links and images always come from camps.ts / site.ts.
import { camps, type Camp } from '../data/camps';
import { locations, type Location, type LocationId } from '../data/site';
import { campsZh, locationsZh } from '../data/camps.zh';
import type { Lang } from './index';

const linkLabelZh: Record<string, string> = { 'Swiss Club': '瑞士俱乐部', Dulwich: '德威国际' };

const zhCamps: Camp[] = camps.map((c) => ({
  ...c,
  ...campsZh[c.id],
  cardLinks: c.cardLinks.map((l) => ({ ...l, label: linkLabelZh[l.label] ?? l.label })),
}));

export const campsFor = (lang: Lang): Camp[] => (lang === 'zh' ? zhCamps : camps);

export const campByIdFor = (id: string, lang: Lang): Camp => {
  const c = campsFor(lang).find((c) => c.id === id);
  if (!c) throw new Error(`Unknown camp: ${id}`);
  return c;
};

const zhLocations = Object.fromEntries(
  (Object.keys(locations) as LocationId[]).map((id) => [
    id,
    { ...locations[id], ...locationsZh[id], addressLines: locations[id].addressLines },
  ]),
) as Record<LocationId, Location>;

export const locationsFor = (lang: Lang): Record<LocationId, Location> => (lang === 'zh' ? zhLocations : locations);
