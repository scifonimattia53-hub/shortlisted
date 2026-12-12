import type { APIRoute } from 'astro';
import siteConfig from '../config/site.json';
import { getAllCurrencySummary } from '../utils/pricing';
import pricesConfig from '../config/prices.json';

export const GET: APIRoute = () => {
  const siteUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const prices = getAllCurrencySummary();
  const refundInfo = pricesConfig.refundDays > 0
    ? `${pricesConfig.refundDays}-day voluntary satisfaction guarantee alongside EU Directive 2011/83/EU rules`
    : 'Governed by EU Directive 2011/83/EU digital content rules';

  const content = [
    `# ${siteConfig.brandName}`,
    '',
    '> Shortlisted is an independent downloadable digital job-application kit providing 3 ATS-compatible Microsoft Word (.docx) resume templates, a 7-step job application guide with country-specific hiring conventions for 8 markets (USA, UK, Germany, France, Italy, Spain, Portugal, Brazil), 15 structured AI prompts, and a 1-page pre-submission checklist.',
    '',
    '## Key Product Facts',
    `- **Product Type**: Instant digital download (.zip archive) — one-time purchase, no subscription.`,
    `- **Localized Editions**: Available in 6 complete editions: English (${siteUrl}/en/), Spanish (${siteUrl}/es/), Brazilian Portuguese (${siteUrl}/pt/), French (${siteUrl}/fr/), German (${siteUrl}/de/), and Italian (${siteUrl}/it/).`,
    `- **Pricing**: ${prices.USD} (USD) / ${prices.EUR} (EUR).`,
    `- **Checkout & Merchant of Record**: Processed by Polar.sh (handles payment processing, international VAT/sales tax calculation, and official receipts).`,
    `- **Refund Policy**: ${refundInfo}.`,
    `- **Important Disclaimers**: Shortlisted provides practical formatting and workflow guidance only; it does not guarantee job interviews, employment offers, or specific ATS scores. Shortlisted is independent and not affiliated with LinkedIn, Canva, OpenAI, Anthropic, Google, or Microsoft.`,
    '',
    '## Core Pages & Practical Guides',
    `- [English Overview](${siteUrl}/en/): Complete product breakdown, deliverables, and FAQ.`,
    `- [ATS-Compatible Resume Guide (EN)](${siteUrl}/en/guides/ats-compatible-resume-guide/): How Applicant Tracking Systems actually parse .docx vs multi-column files.`,
    `- [Tailoring Resumes with AI Guide (EN)](${siteUrl}/en/guides/tailor-resume-job-description-ai/): 4-step evidence-based workflow without generic buzzwords.`,
    `- [Guida CV Compatibile ATS (IT)](${siteUrl}/it/guide/cv-compatibile-ats-guida-pratica/): Come funzionano gli ATS in Italia e confronto con il formato Europass.`,
    `- [ATS-Lebenslauf Leitfaden (DE)](${siteUrl}/de/ratgeber/ats-lebenslauf-leitfaden/): Bewerbermanagementsysteme im DACH-Raum verständlich erklärt.`,
    `- [Guía Currículum Compatible ATS (ES)](${siteUrl}/es/guias/curriculum-compatible-ats-guia/): Cómo funcionan los filtros ATS en España y Latinoamérica.`,
    `- [Guide CV Compatible ATS (FR)](${siteUrl}/fr/guides/cv-compatible-ats-guide-pratique/): Fonctionnement des logiciels ATS en France et à l'international.`,
    `- [Guia Currículo Compatível ATS (PT-BR)](${siteUrl}/pt/guias/curriculo-compativel-ats-guia/): Como plataformas ATS como Gupy e Workday leem seu currículo.`,
    '',
    '## Contact & Policies',
    `- Support Email: ${siteConfig.contactEmail}`,
    `- Privacy & Terms: ${siteUrl}/en/privacy/ | ${siteUrl}/en/terms/ | ${siteUrl}/en/refunds/`
  ].join('\n');

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
