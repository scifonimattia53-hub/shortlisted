import type { Locale } from './routes';
import type { LocaleDictionary } from './types';
import { enDict } from './en';
import { esDict } from './es';
import { ptDict } from './pt';
import { frDict } from './fr';
import { deDict } from './de';
import { itDict } from './it';

export type { LocaleDictionary, DeliverableItem, FAQItem, LegalSection } from './types';
export * from './routes';

export const DICTIONARIES: Record<Locale, LocaleDictionary> = {
  en: enDict,
  es: esDict,
  pt: ptDict,
  fr: frDict,
  de: deDict,
  it: itDict
};

export function getDictionary(locale: Locale): LocaleDictionary {
  return DICTIONARIES[locale] || enDict;
}
