import type { Locale } from '../../i18n/routes';

export type GuideId = 'ats-guide' | 'ai-tailoring-guide';

export interface GuideTable {
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface Guide {
  id: GuideId;
  locale: Locale;
  slug: string;
  title: string;
  metaDescription: string;
  quickAnswer: string;
  updatedAt: string;
  readingTime: string;
  sections: GuideSection[];
  faqs: GuideFAQ[];
}
