/**
 * Date helpers for timeline data. Dates are 'YYYY-MM' or 'YYYY'; null = present.
 */

function parse(value) {
  if (!value) return null;
  const [y, m] = String(value).split('-').map(Number);
  return { year: y, month: m || null };
}

/** 'YYYY-MM' → 'May 2026', 'YYYY' → '2017', null → presentLabel. */
export function formatMonth(value, presentLabel = 'Present', locale = 'en') {
  const d = parse(value);
  if (!d) return presentLabel;
  if (!d.month) return String(d.year);
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(
    new Date(d.year, d.month - 1, 1),
  );
}

/** Inclusive month count between two 'YYYY-MM' values (end null = today). */
export function monthsBetween(start, end) {
  const s = parse(start);
  if (!s?.month) return null;
  const now = new Date();
  const e = parse(end) ?? { year: now.getFullYear(), month: now.getMonth() + 1 };
  if (!e.month) return null;
  return (e.year - s.year) * 12 + (e.month - s.month) + 1;
}

/** 35 → '2 yrs 11 mos' using unit labels from data. */
export function formatDuration(months, units) {
  if (!months || months < 1) return '';
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} ${y === 1 ? units.year : units.years}`);
  if (m) parts.push(`${m} ${m === 1 ? units.month : units.months}`);
  return parts.join(' ');
}
