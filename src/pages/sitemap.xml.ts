import type { APIRoute } from 'astro';
import siteConfig from '../config/site.json';
import { LOCALES, LOCALE_HTML_LANG, DEFAULT_LOCALE, getPagePath, getAlternatePagePaths, getGuidePath, type PageKey } from '../i18n';
import { getGuidesForLocale, getAlternateGuideUrls } from '../data/guides';

export const GET: APIRoute = () => {
  const siteUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const lastmod = siteConfig.lastUpdated;
  const publicPages: PageKey[] = ['home', 'guides', 'faq', 'about', 'contact', 'privacy', 'terms', 'refunds', 'cookies', 'legal'];

  const urls: string[] = [];

  for (const page of publicPages) {
    const alts = getAlternatePagePaths(page);
    for (const loc of LOCALES) {
      const locUrl = `${siteUrl}${getPagePath(loc, page)}`;
      const altLinks = LOCALES.map(
        (aLoc) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_HTML_LANG[aLoc]}" href="${siteUrl}${alts[aLoc]}" />`
      ).join('\n');
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${alts[DEFAULT_LOCALE]}" />`;
      urls.push([
        '  <url>',
        `    <loc>${locUrl}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        altLinks,
        xDefault,
        '  </url>'
      ].join('\n'));
    }
  }

  for (const loc of LOCALES) {
    const guides = getGuidesForLocale(loc);
    for (const g of guides) {
      const locUrl = `${siteUrl}${getGuidePath(loc, g.slug)}`;
      const altMap = getAlternateGuideUrls(g.id);
      const altLinks = LOCALES.map(
        (aLoc) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_HTML_LANG[aLoc]}" href="${siteUrl}${altMap[aLoc]}" />`
      ).join('\n');
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${altMap[DEFAULT_LOCALE]}" />`;
      urls.push([
        '  <url>',
        `    <loc>${locUrl}</loc>`,
        `    <lastmod>${g.updatedAt}</lastmod>`,
        altLinks,
        xDefault,
        '  </url>'
      ].join('\n'));
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>'
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
