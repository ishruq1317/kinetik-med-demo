/** Site map: one entry per page, with a localized URL per language. Order = navigation order. */
import type { I18n, Lang } from './types.ts';

export type PageKey = 'home' | 'map' | 'schedule' | 'recovery' | 'costs' | 'team' | 'stories';

export const PAGES: { key: PageKey; path: I18n }[] = [
  { key: 'home', path: { en: '/', de: '/de/' } },
  { key: 'map', path: { en: '/injury-map/', de: '/de/verletzungskarte/' } },
  { key: 'schedule', path: { en: '/schedule/', de: '/de/termine/' } },
  { key: 'recovery', path: { en: '/recovery/', de: '/de/verlauf/' } },
  { key: 'costs', path: { en: '/costs/', de: '/de/kosten/' } },
  { key: 'team', path: { en: '/specialists/', de: '/de/spezialisten/' } },
  { key: 'stories', path: { en: '/stories/', de: '/de/erfahrungen/' } },
];

export const FEATURE_PAGES = PAGES.filter((p) => p.key !== 'home');

export const href = (key: PageKey, lang: Lang): string => (PAGES.find((p) => p.key === key) ?? PAGES[0]).path[lang];

/** The feature page after `key` (wraps around), used for the "Next" band. */
export function nextPage(key: PageKey): PageKey {
  const i = FEATURE_PAGES.findIndex((p) => p.key === key);
  return FEATURE_PAGES[(i + 1) % FEATURE_PAGES.length].key;
}
