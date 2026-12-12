export const LOCALES = ['en', 'es', 'pt', 'fr', 'de', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  pt: 'Português (BR)',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano'
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: 'en',
  es: 'es',
  pt: 'pt-BR',
  fr: 'fr',
  de: 'de',
  it: 'it'
};

export const OG_LOCALE_MAP: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_ES',
  pt: 'pt_BR',
  fr: 'fr_FR',
  de: 'de_DE',
  it: 'it_IT'
};

export type PageKey =
  | 'home'
  | 'guides'
  | 'faq'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refunds'
  | 'cookies'
  | 'legal'
  | 'thankYou';

export const PAGE_SLUGS: Record<Locale, Record<PageKey, string>> = {
  en: { home: '', guides: 'guides', faq: 'faq', about: 'about', contact: 'contact', privacy: 'privacy', terms: 'terms', refunds: 'refunds', cookies: 'cookies', legal: 'legal-notice', thankYou: 'thank-you' },
  es: { home: '', guides: 'guias', faq: 'preguntas-frecuentes', about: 'sobre-nosotros', contact: 'contacto', privacy: 'privacidad', terms: 'terminos', refunds: 'reembolsos', cookies: 'cookies', legal: 'aviso-legal', thankYou: 'gracias' },
  pt: { home: '', guides: 'guias', faq: 'perguntas-frequentes', about: 'sobre', contact: 'contato', privacy: 'privacidade', terms: 'termos', refunds: 'reembolso', cookies: 'cookies', legal: 'aviso-legal', thankYou: 'obrigado' },
  fr: { home: '', guides: 'guides', faq: 'faq', about: 'a-propos', contact: 'contact', privacy: 'confidentialite', terms: 'conditions', refunds: 'remboursement', cookies: 'cookies', legal: 'mentions-legales', thankYou: 'merci' },
  de: { home: '', guides: 'ratgeber', faq: 'haeufige-fragen', about: 'ueber-uns', contact: 'kontakt', privacy: 'datenschutz', terms: 'agb', refunds: 'widerruf', cookies: 'cookies', legal: 'impressum', thankYou: 'danke' },
  it: { home: '', guides: 'guide', faq: 'faq', about: 'chi-siamo', contact: 'contatti', privacy: 'privacy', terms: 'termini', refunds: 'rimborsi', cookies: 'cookie', legal: 'note-legali', thankYou: 'grazie' }
};

export function getPagePath(locale: Locale, page: PageKey): string {
  const slug = PAGE_SLUGS[locale][page];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

export function getAlternatePagePaths(page: PageKey): Record<Locale, string> {
  return {
    en: getPagePath('en', page),
    es: getPagePath('es', page),
    pt: getPagePath('pt', page),
    fr: getPagePath('fr', page),
    de: getPagePath('de', page),
    it: getPagePath('it', page)
  };
}

export function getGuidePath(locale: Locale, guideSlug: string): string {
  return `/${locale}/${PAGE_SLUGS[locale].guides}/${guideSlug}/`;
}

export function isValidLocale(val: string | undefined): val is Locale {
  return Boolean(val && (LOCALES as readonly string[]).includes(val));
}
