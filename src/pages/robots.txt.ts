import type { APIRoute } from 'astro';
import siteConfig from '../config/site.json';

export const GET: APIRoute = () => {
  const siteUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const body = siteConfig.usingTemporarySubdomain
    ? [
        '# Temporary subdomain active - blocking indexing until custom domain is connected',
        'User-agent: *',
        'Disallow: /'
      ].join('\n')
    : [
        'User-agent: *',
        'Allow: /',
        'Disallow: /*/thank-you/',
        'Disallow: /*/gracias/',
        'Disallow: /*/obrigado/',
        'Disallow: /*/merci/',
        'Disallow: /*/danke/',
        'Disallow: /*/grazie/',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: ChatGPT-User',
        'Allow: /',
        '',
        'User-agent: Claude-Web',
        'Allow: /',
        '',
        'User-agent: PerplexityBot',
        'Allow: /',
        '',
        'User-agent: Google-Extended',
        'Allow: /',
        '',
        `Sitemap: ${siteUrl}/sitemap.xml`
      ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
