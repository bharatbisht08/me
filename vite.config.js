import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import portfolio from './src/data/portfolio.js';
import { buildSeo } from './src/utils/seo.js';

const escape = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Writes title / meta / Open Graph / Twitter / JSON-LD tags from
 * src/data/portfolio.js into index.html, so link previews work for crawlers
 * that don't execute JavaScript. `data-rh` lets react-helmet-async take them
 * over at runtime instead of duplicating them.
 */
function seoHtml() {
  return {
    name: 'portfolio-seo-html',
    transformIndexHtml(html) {
      const seo = buildSeo(portfolio);
      const tags = [
        `<title data-rh="true">${escape(seo.title)}</title>`,
        ...seo.tags.map((t) =>
          t.property
            ? `<meta data-rh="true" property="${t.property}" content="${escape(t.content)}" />`
            : `<meta data-rh="true" name="${t.name}" content="${escape(t.content)}" />`,
        ),
        ...seo.links.map((l) => `<link data-rh="true" rel="${l.rel}" href="${escape(l.href)}" />`),
        `<script data-rh="true" type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
      ].join('\n    ');
      return html.replace('<!--seo-->', tags);
    },
  };
}

export default defineConfig({
  plugins: [react(), seoHtml()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
