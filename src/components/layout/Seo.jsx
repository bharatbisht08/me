import { Helmet } from 'react-helmet-async';
import portfolio from '@/data/portfolio';
import { useTheme } from '@/context/ThemeContext';
import { buildSeo } from '@/utils/seo';

/**
 * Document head: title, description, keywords, Open Graph, Twitter card,
 * canonical link and JSON-LD — all from `portfolio.meta`.
 * The same tags are written into index.html at build time (vite.config.js).
 */
export default function Seo({ overrides }) {
  const { theme } = useTheme();
  const seo = buildSeo(portfolio, overrides, theme);

  return (
    <Helmet>
      <html lang="en" />
      <title>{seo.title}</title>
      {seo.tags.map((t) =>
        t.property ? (
          <meta key={t.property} property={t.property} content={t.content} />
        ) : (
          <meta key={t.name} name={t.name} content={t.content} />
        ),
      )}
      {seo.links.map((l) => (
        <link key={l.rel} rel={l.rel} href={l.href} />
      ))}
      <script type="application/ld+json">{JSON.stringify(seo.jsonLd)}</script>
    </Helmet>
  );
}
