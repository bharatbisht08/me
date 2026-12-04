const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

/** 159999 → "₹1,59,999" (Indian digit grouping). */
export const formatINR = (amount) => inr.format(Math.round(amount || 0));
