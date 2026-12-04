import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import portfolio from './src/data/portfolio.js';
import { pricingPage } from './src/data/pricing.js';
import { buildSeo } from './src/utils/seo.js';

const escape = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const SEO_START = '<!--seo:start-->';
const SEO_END = '<!--seo:end-->';

/** Title / meta / Open Graph / Twitter / JSON-LD tags as HTML. */
function seoTags(overrides) {
  const seo = buildSeo(portfolio, overrides);
  return [
    SEO_START,
    `<title data-rh="true">${escape(seo.title)}</title>`,
    ...seo.tags.map((t) =>
      t.property
        ? `<meta data-rh="true" property="${t.property}" content="${escape(t.content)}" />`
        : `<meta data-rh="true" name="${t.name}" content="${escape(t.content)}" />`,
    ),
    ...seo.links.map((l) => `<link data-rh="true" rel="${l.rel}" href="${escape(l.href)}" />`),
    `<script data-rh="true" type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
    SEO_END,
  ].join('\n    ');
}

/**
 * Writes SEO tags from src/data into the HTML at build time, so link previews
 * work for crawlers that don't execute JavaScript. `data-rh` lets
 * react-helmet-async take them over at runtime instead of duplicating them.
 *
 * Also emits dist/pricing/index.html and dist/projects/index.html with each
 * page's own tags.
 */
function seoHtml() {
  let outDir = 'dist';
  return {
    name: 'portfolio-seo-html',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return html.replace('<!--seo-->', seoTags());
    },
    closeBundle() {
      let html;
      try {
        html = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      } catch {
        return; // dev server — nothing to write
      }
      const start = html.indexOf(SEO_START);
      const end = html.indexOf(SEO_END) + SEO_END.length;
      if (start < 0 || end < start) return;
      // One HTML file per page, each with its own SEO tags.
      const pages = [
        { dir: 'pricing', seo: pricingPage.seo },
        { dir: 'projects', seo: portfolio.projects.page.seo },
      ];
      for (const { dir, seo } of pages) {
        mkdirSync(resolve(outDir, dir), { recursive: true });
        writeFileSync(resolve(outDir, dir, 'index.html'), html.slice(0, start) + seoTags(seo) + html.slice(end));
      }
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
