/**
 * Pricing helpers — the only place that turns src/data/pricing.js into
 * prices, estimates and URLs. Components never hardcode prices.
 */
import { addons, categories, extraServices, offer, plans } from '@/data/pricing';
import { formatINR } from './currency';

export { formatINR };

export const getCategory = (id) => categories.find((c) => c.id === id);
export const getPlan = (categoryId, planId) => getCategory(categoryId)?.plans.find((p) => p.id === planId);
export const getAddon = (id) => addons.find((a) => a.id === id);
export const popularPlan = (category) => category?.plans.find((p) => p.popular) ?? category?.plans[0];
export const isPricedService = (id) => Boolean(getCategory(id));
export const serviceName = (id) => getCategory(id)?.name ?? extraServices.find((s) => s.id === id)?.name ?? '';

/** "₹6,999" or "₹1,59,999+" */
export const formatPlanPrice = (plan) => (plan ? `${formatINR(plan.price)}${plan.priceSuffix ?? ''}` : '');

export const minPrice = Math.min(...plans.map((p) => p.price));
export const minPriceFor = (categoryId) => Math.min(...(getCategory(categoryId)?.plans ?? []).map((p) => p.price));

/** Replace {minPrice} and {addon:<id>} placeholders with live, formatted prices. */
export function fillPrices(text = '') {
  return text
    .replace(/\{minPrice\}/g, formatINR(minPrice))
    .replace(/\{addon:([\w-]+)\}/g, (m, id) => (getAddon(id) ? formatINR(getAddon(id).price) : m));
}

/* ---------- Offer ---------- */

/** The offer ends at 23:59:59 IST on `offer.endDate`. */
export const offerEndsAt = () => (offer.endDate ? new Date(`${offer.endDate}T23:59:59+05:30`) : null);

export function isOfferActive(now = Date.now()) {
  const end = offerEndsAt();
  return Boolean(offer.enabled && end && now <= end.getTime());
}

export const planGetsOffer = (plan) => Boolean(plan && isOfferActive() && plan.tier >= offer.minTier);

/** Unit price of an add-on for a given plan (the offer can make one free). */
export function addonUnitPrice(addon, plan) {
  if ((offer.freeAddons ?? []).includes(addon.id) && planGetsOffer(plan)) return 0;
  return addon.price;
}

/* ---------- Estimates ---------- */

/**
 * @param {object|undefined} plan  a plan from pricing.js (or undefined)
 * @param {Record<string, number>} selected  add-on id → quantity
 */
export function estimate(plan, selected = {}) {
  const items = Object.entries(selected)
    .filter(([id, qty]) => getAddon(id) && qty > 0)
    .map(([id, qty]) => {
      const addon = getAddon(id);
      const unitPrice = addonUnitPrice(addon, plan);
      return { ...addon, qty, unitPrice, total: unitPrice * qty };
    });
  const addonsTotal = items.reduce((sum, i) => sum + i.total, 0);
  return { plan, items, addonsTotal, total: (plan?.price ?? 0) + addonsTotal };
}

/* ---------- URL <-> selection ---------- */

/** "extra-page:3,logo" → { 'extra-page': 3, logo: 1 } (unknown ids ignored) */
export function parseAddons(value = '') {
  return value
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .reduce((acc, part) => {
      const [id, qty] = part.split(':');
      if (getAddon(id)) acc[id] = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
      return acc;
    }, {});
}

/** { 'extra-page': 3, logo: 1 } → "extra-page:3,logo" */
export const serializeAddons = (selected = {}) =>
  Object.entries(selected)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => (qty > 1 ? `${id}:${qty}` : id))
    .join(',');

/** Home-page contact link that pre-fills the form: /?service=…&plan=…&addons=…#contact */
export function contactLink({ service, plan, addons: selected } = {}) {
  const params = new URLSearchParams();
  if (service) params.set('service', service);
  if (plan) params.set('plan', plan);
  const a = serializeAddons(selected);
  if (a) params.set('addons', a);
  const search = params.toString();
  return { pathname: '/', search: search ? `?${search}` : '', hash: '#contact' };
}
