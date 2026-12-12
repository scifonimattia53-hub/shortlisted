import type { Locale } from './routes';

export interface DeliverableItem {
  title: string;
  format: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LocaleDictionary {
  locale: Locale;
  languageLabel: string;
  meta: {
    homeTitle: string;
    homeDescription: string;
    guidesTitle: string;
    guidesDescription: string;
    faqTitle: string;
    faqDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    contactTitle: string;
    contactDescription: string;
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    refundsTitle: string;
    refundsDescription: string;
    cookiesTitle: string;
    cookiesDescription: string;
    legalTitle: string;
    legalDescription: string;
    thankYouTitle: string;
    thankYouDescription: string;
  };
  nav: {
    home: string;
    guides: string;
    faq: string;
    about: string;
    contact: string;
    buyCta: string;
    skipToContent: string;
    themeToggle: string;
    languageMenu: string;
  };
  banner: {
    langPrompt: string;
    langSwitchBtn: string;
    dismissBtn: string;
    consentTitle: string;
    consentBody: string;
    consentAccept: string;
    consentDecline: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    instantBadge: string;
    guaranteeBadgeTemplate: string;
    languageNoteTemplate: string;
    disclaimerLine: string;
    mockupTitle: string;
    mockupSubtitle: string;
    mockupTabs: {
      cv: string;
      countries: string;
      prompts: string;
      checklist: string;
    };
  };
  problem: {
    eyebrow: string;
    title: string;
    quickSummary: string;
    paragraphs: string[];
    mythTitle: string;
    mythText: string;
    realityTitle: string;
    realityText: string;
  };
  deliverables: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: DeliverableItem[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    steps: {
      stepNumber: string;
      title: string;
      description: string;
    }[];
  };
  fit: {
    eyebrow: string;
    title: string;
    forTitle: string;
    forItems: string[];
    notForTitle: string;
    notForItems: string[];
  };
  freePreview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    checklistPreviewTitle: string;
    checklistItems: string[];
    formTitle: string;
    formSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitBtn: string;
    privacyNote: string;
    successMessage: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  guarantee: {
    eyebrow: string;
    titleTemplate: string;
    bodyTemplate: string;
    euLegalNote: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    verifiedLabel: string;
  };
  guidesHub: {
    eyebrow: string;
    title: string;
    quickAnswer: string;
    readGuideBtn: string;
    updatedLabel: string;
    ctaBoxTitle: string;
    ctaBoxBody: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    quickAnswer: string;
    sections: LegalSection[];
  };
  contactPage: {
    eyebrow: string;
    title: string;
    quickAnswer: string;
    directEmailLabel: string;
    responseTimeNote: string;
    feedbackPromptTitle: string;
    feedbackPromptBody: string;
    feedbackBtn: string;
  };
  thankYouPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadReminderTitle: string;
    downloadReminderBody: string;
    surveyTitle: string;
    surveySubtitle: string;
    consentRequiredNote: string;
    loadEmbedBtn: string;
    directSurveyLinkText: string;
    backHomeBtn: string;
  };
  legalPages: {
    lastUpdatedLabel: string;
    professionalReviewNote: string;
    privacy: { title: string; quickAnswer: string; sections: LegalSection[] };
    terms: { title: string; quickAnswer: string; sections: LegalSection[] };
    refunds: { title: string; quickAnswer: string; sections: LegalSection[] };
    cookies: { title: string; quickAnswer: string; sections: LegalSection[] };
    legal: { title: string; quickAnswer: string; sections: LegalSection[] };
  };
  footer: {
    tagline: string;
    productHeading: string;
    guidesHeading: string;
    legalHeading: string;
    links: {
      privacy: string;
      terms: string;
      refunds: string;
      cookies: string;
      legal: string;
    };
    nonAffiliationDisclaimer: string;
    noGuaranteeDisclaimer: string;
    copyrightTemplate: string;
  };
  mobileSticky: {
    label: string;
    cta: string;
  };
}
