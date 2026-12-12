import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import siteConfig from './src/config/site.json' with { type: 'json' };

export default defineConfig({
  site: siteConfig.siteUrl,
  output: 'static',
  trailingSlash: 'always',
  integrations: [tailwind()],
  build: {
    format: 'directory'
  }
});
