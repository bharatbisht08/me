/**
 * Sample content guard.
 *
 * Items marked `sample: true` in the data file are visible while developing
 * (`npm run dev`) so the design can be reviewed, but are stripped from
 * production builds so placeholder projects or testimonials never go live.
 */
export const SHOW_SAMPLES = import.meta.env.DEV;

export const publishable = (items = []) => items.filter((item) => SHOW_SAMPLES || !item.sample);
