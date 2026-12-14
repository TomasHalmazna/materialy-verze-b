import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Adresa webu a podsložka, ve které běží. Na GitHub Pages je to typicky
// https://<organizace>.github.io/<repozitar>/ – workflow obě hodnoty nastaví samo
// (viz .github/workflows/deploy.yml). Lokálně stačí výchozí hodnoty.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false }]],
    }),
  },
});
