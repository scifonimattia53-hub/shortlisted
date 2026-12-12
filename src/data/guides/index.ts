import type { Locale } from '../../i18n/routes';
import { getGuidePath } from '../../i18n/routes';
import type { Guide, GuideId } from './types';
import { enGuides } from './en';
import { esGuides } from './es';
import { ptGuides } from './pt';
import { frGuides } from './fr';
import { deGuides } from './de';
import { itGuides } from './it';

export type { Guide, GuideId, GuideSection, GuideFAQ, GuideTable } from './types';

export const GUIDES_BY_LOCALE: Record<Locale, Guide[]> = {
  en: enGuides,
  es: esGuides,
  pt: ptGuides,
  fr: frGuides,
  de: deGuides,
  it: itGuides
};

export function getGuidesForLocale(locale: Locale): Guide[] {
  return GUIDES_BY_LOCALE[locale] || enGuides;
}

export function getGuideBySlug(locale: Locale, slug: string): Guide | undefined {
  return getGuidesForLocale(locale).find((g) => g.slug === slug);
}

export function getAlternateGuideUrls(guideId: GuideId): Record<Locale, string> {
  const result = {} as Record<Locale, string>;
  for (const loc of Object.keys(GUIDES_BY_LOCALE) as Locale[]) {
    const match = GUIDES_BY_LOCALE[loc].find((g) => g.id === guideId);
    result[loc] = match ? getGuidePath(loc, match.slug) : `/${loc}/`;
  }
  return result;
}
