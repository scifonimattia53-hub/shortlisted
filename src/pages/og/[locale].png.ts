import type { APIRoute, GetStaticPaths } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { LOCALES, LOCALE_NAMES, getDictionary, type Locale } from '../../i18n';
import { getPriceForLocale } from '../../utils/pricing';

export const getStaticPaths: GetStaticPaths = () => {
  return LOCALES.map((locale) => ({ params: { locale } }));
};

const regularFontPath = path.resolve('src/assets/fonts/Lato-Regular.ttf');
const boldFontPath = path.resolve('src/assets/fonts/Lato-Bold.ttf');
const regularFont = fs.readFileSync(regularFontPath);
const boldFont = fs.readFileSync(boldFontPath);

export const GET: APIRoute = async ({ params }) => {
  const locale = (params.locale as Locale) || 'en';
  const dict = getDictionary(locale);
  const price = getPriceForLocale(locale);

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0F172A',
          color: '#FFFFFF',
          padding: '64px 72px',
          fontFamily: 'Lato'
        },
        children: [
          {
            type: 'div',
            props: {
              style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
              children: [
                {
                  type: 'div',
                  props: {
                    style: { display: 'flex', alignItems: 'center', gap: '16px' },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: {
                            width: '52px',
                            height: '52px',
                            borderRadius: '12px',
                            backgroundColor: '#4F46E5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '30px',
                            fontWeight: 700
                          },
                          children: 'S'
                        }
                      },
                      {
                        type: 'span',
                        props: {
                          style: { fontSize: '32px', fontWeight: 700, letterSpacing: '-0.02em' },
                          children: 'Shortlisted'
                        }
                      }
                    ]
                  }
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      backgroundColor: '#1E293B',
                      border: '1px solid #334155',
                      borderRadius: '999px',
                      padding: '10px 24px',
                      fontSize: '22px',
                      color: '#CBD5E1'
                    },
                    children: `${LOCALE_NAMES[locale]} · ${price.formatted}`
                  }
                }
              ]
            }
          },
          {
            type: 'div',
            props: {
              style: { display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1000px' },
              children: [
                {
                  type: 'div',
                  props: {
                    style: { fontSize: '48px', fontWeight: 700, lineHeight: 1.18, color: '#F8FAFC' },
                    children: dict.hero.headline
                  }
                },
                {
                  type: 'div',
                  props: {
                    style: { fontSize: '24px', lineHeight: 1.45, color: '#94A3B8' },
                    children: dict.hero.subheadline
                  }
                }
              ]
            }
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                gap: '16px',
                borderTop: '1px solid #1E293B',
                paddingTop: '24px',
                fontSize: '20px',
                color: '#A5B4FC'
              },
              children: [
                { type: 'span', props: { children: '• 3 ATS Word (.docx) Templates' } },
                { type: 'span', props: { children: '• 8-Country Notes' } },
                { type: 'span', props: { children: '• 15 AI Prompts' } },
                { type: 'span', props: { children: '• Pre-Send Checklist' } }
              ]
            }
          }
        ]
      }
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Lato', data: regularFont, weight: 400, style: 'normal' },
        { name: 'Lato', data: boldFont, weight: 700, style: 'normal' }
      ]
    }
  );

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });
  const pngBuffer = resvg.render().asPng();

  return new Response(pngBuffer, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
};
