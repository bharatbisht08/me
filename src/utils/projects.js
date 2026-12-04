import portfolio from '@/data/portfolio';
import { publishable } from './content';

/** Live projects that may be shown (sample items are dev-only). */
export const liveProjects = publishable(portfolio.projects.live.items);

/** Counts for the stats strip — always derived from the data. */
export function projectStats(items = liveProjects) {
  const counts = {
    live: items.length,
    lending: items.filter((p) => p.category === 'lending').length,
    lms: items.filter((p) => p.lmsUrl).length,
    wordpress: items.filter((p) => p.category === 'wordpress').length,
  };
  return portfolio.projects.stats
    .map((s) => ({ ...s, value: counts[s.id] ?? 0 }))
    .filter((s) => s.value > 0);
}

/** Featured projects for the home page (falls back to the first three). */
export function featuredProjects(items = liveProjects, max = 3) {
  const featured = items.filter((p) => p.featured);
  return (featured.length ? featured : items).slice(0, max);
}
