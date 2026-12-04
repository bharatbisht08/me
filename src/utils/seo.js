/**
 * Builds the SEO / social tags from `portfolio.meta`.
 *
 * Shared by:
 *  - the Vite plugin in vite.config.js, which writes the tags into index.html
 *    at build time (social crawlers don't run JavaScript), and
 *  - <Seo /> (react-helmet-async), which keeps them in sync at runtime.
 *
 * Must stay free of browser / Vite-only APIs because it also runs in Node.
 */

const absolute = (siteUrl, path) => {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  return siteUrl ? `${siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? '' : '/'}${path}` : path;
};

export function buildSeo(portfolio, overrides = {}, theme = 'light') {
  const meta = { ...portfolio.meta, ...overrides };
  const themeColor = typeof meta.themeColor === 'object' ? meta.themeColor[theme] : meta.themeColor;
  const image = absolute(meta.siteUrl, meta.ogImage);
  const path = meta.path || '/';
  const url = meta.siteUrl ? `${meta.siteUrl.replace(/\/$/, '')}${path}` : '';

  const tags = [
    { name: 'description', content: meta.description },
    { name: 'keywords', content: (meta.keywords ?? []).join(', ') },
    { name: 'author', content: meta.author },
    { name: 'theme-color', content: themeColor },
    ...(meta.noindex ? [{ name: 'robots', content: 'noindex' }] : []),

    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: portfolio.personal.name },
    { property: 'og:title', content: meta.title },
    { property: 'og:description', content: meta.description },
    { property: 'og:locale', content: meta.locale },
    ...(url ? [{ property: 'og:url', content: url }] : []),
    ...(image
      ? [
          { property: 'og:image', content: image },
          { property: 'og:image:width', content: '1200' },
          { property: 'og:image:height', content: '630' },
          { property: 'og:image:alt', content: meta.ogImageAlt },
        ]
      : []),

    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: meta.title },
    { name: 'twitter:description', content: meta.description },
    ...(image ? [{ name: 'twitter:image', content: image }, { name: 'twitter:image:alt', content: meta.ogImageAlt }] : []),
    ...(meta.twitterHandle
      ? [
          { name: 'twitter:site', content: meta.twitterHandle },
          { name: 'twitter:creator', content: meta.twitterHandle },
        ]
      : []),
  ].filter((t) => t.content);

  const links = url ? [{ rel: 'canonical', href: url }] : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolio.personal.name,
    jobTitle: meta.title.split('—')[1]?.trim() || meta.title,
    email: `mailto:${portfolio.personal.email}`,
    address: { '@type': 'PostalAddress', addressLocality: portfolio.personal.location },
    ...(url && { url }),
    sameAs: portfolio.personal.socials.map((s) => s.href).filter((h) => /^https?:/.test(h)),
  };

  return { title: meta.title, tags, links, jsonLd };
}
