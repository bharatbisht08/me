/**
 * PRICING — single source of truth.
 *
 * ALL PRICES ARE DEVELOPMENT COST ONLY. Third-party costs (domain, hosting,
 * premium themes/plugins, paid APIs, SMS/email services, payment-gateway fees,
 * cloud bills) are paid by the client directly, at actual cost — see
 * `pricingPage.devCostNote`.
 *
 * Every price shown on the site (pricing page, quote calculator, contact form,
 * home-page teasers) is read from this file. Change a number here and it
 * updates everywhere.
 *
 * Prices are plain numbers in INR and formatted with Intl.NumberFormat('en-IN')
 * (e.g. 159999 → ₹1,59,999). See src/utils/currency.js.
 *
 * Features are defined once per category with the tier they start at
 * (1 = first plan, 2 = middle, 3 = top). Each plan's `features[]` and
 * `notIncluded[]` are derived from that list, so the cards and the comparison
 * table always agree.
 *
 * Keep this file free of browser-only APIs: vite.config.js imports it to
 * write the pricing page's SEO tags at build time.
 */

import portfolio from './portfolio.js';

const NAME = portfolio.personal.name;

// Local formatter: this file is also loaded by vite.config.js (no '@/' aliases there).
const inr = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

/* ------------------------------------------------------------------ */
/* Categories & plans                                                  */
/* ------------------------------------------------------------------ */

const rawCategories = [
  {
    id: 'static',
    name: 'Static Website',
    shortName: 'Static',
    tech: 'HTML, CSS, JS',
    icon: 'html',
    tagline: 'Fast, simple websites for small businesses, portfolios and landing pages.',
    marketPrice: '₹5,000 – ₹40,000',
    // Extra comparison rows shown as text (e.g. page counts).
    specs: [{ key: 'pages', label: 'Pages' }],
    features: [
      { label: 'Mobile responsive design', from: 1 },
      { label: 'Contact form', from: 1 },
      { label: 'WhatsApp chat button', from: 1 },
      { label: 'Social media links', from: 1 },
      { label: 'Scroll animations', from: 2 },
      { label: 'Basic SEO setup', from: 2 },
      { label: 'Google Maps integration', from: 2 },
      { label: 'Speed optimisation', from: 2 },
      { label: 'Custom UI & interactions', from: 3 },
      { label: 'Advanced SEO', from: 3 },
      { label: 'Google Analytics', from: 3 },
    ],
    plans: [
      { id: 'basic', name: 'Basic', tier: 1, price: 1499, delivery: '3–4 days', revisions: '2', specs: { pages: 'Up to 5' } },
      { id: 'standard', name: 'Standard', tier: 2, price: 2999, popular: true, delivery: '5–7 days', revisions: '3', specs: { pages: 'Up to 10' } },
      { id: 'advanced', name: 'Advanced', tier: 3, price: 5999, delivery: '10 days', revisions: 'Unlimited*', specs: { pages: 'Up to 15' } },
    ],
  },
  {
    id: 'wordpress',
    name: 'WordPress Business / Portfolio',
    shortName: 'WordPress',
    tech: 'WordPress',
    icon: 'wordpress',
    tagline: 'Websites you can edit yourself — ideal for businesses, clinics, schools and portfolios.',
    marketPrice: '₹8,000 – ₹40,000',
    specs: [
      { key: 'pages', label: 'Pages' },
      { key: 'design', label: 'Design' },
      { key: 'support', label: 'Free support' },
    ],
    features: [
      { label: 'Mobile responsive design', from: 1 },
      { label: 'Contact form', from: 1 },
      { label: 'Blog setup', from: 2 },
      { label: 'SEO plugin setup', from: 2 },
      { label: 'Security setup', from: 2 },
      { label: 'Admin training', from: 2 },
      { label: 'Speed optimisation', from: 3 },
      { label: 'Automatic backups', from: 3 },
    ],
    plans: [
      { id: 'basic', name: 'Basic', tier: 1, price: 2499, delivery: '3–5 days', revisions: '2', specs: { pages: '5', design: 'Theme setup & customisation', support: '1 month' } },
      { id: 'standard', name: 'Standard', tier: 2, price: 4999, popular: true, delivery: '7 days', revisions: '3', specs: { pages: '10', design: 'Custom Elementor design', support: '1 month' } },
      { id: 'advanced', name: 'Advanced', tier: 3, price: 8999, delivery: '12–15 days', revisions: 'Unlimited*', specs: { pages: 'Unlimited', design: 'Fully custom design', support: '3 months' } },
    ],
  },
  {
    id: 'wordpress-ecommerce',
    name: 'WordPress E-commerce',
    shortName: 'E-commerce',
    tech: 'WooCommerce',
    icon: 'shopping-cart',
    tagline: 'Online stores with Indian payments, shipping and GST invoices built in.',
    marketPrice: '₹20,000 – ₹1,50,000',
    specs: [
      { key: 'products', label: 'Products' },
      { key: 'design', label: 'Design' },
    ],
    features: [
      { label: 'Razorpay, UPI & COD payment setup', from: 1 },
      { label: 'Order email notifications', from: 1 },
      { label: 'Mobile responsive design', from: 1 },
      { label: 'Shiprocket integration', from: 2 },
      { label: 'Coupons & discounts', from: 2 },
      { label: 'GST invoices', from: 2 },
      { label: 'Multi-vendor or membership', from: 3 },
      { label: 'WhatsApp order alerts', from: 3 },
      { label: 'Custom features', from: 3 },
    ],
    plans: [
      { id: 'basic', name: 'Basic', tier: 1, price: 5999, delivery: '7 days', revisions: '2', specs: { products: 'Up to 50', design: 'Theme setup & customisation' } },
      { id: 'standard', name: 'Standard', tier: 2, price: 9999, popular: true, delivery: '12–15 days', revisions: '3', specs: { products: 'Up to 300', design: 'Custom design' } },
      { id: 'advanced', name: 'Advanced', tier: 3, price: 17999, delivery: '20–30 days', revisions: 'Unlimited*', specs: { products: 'Unlimited', design: 'Custom design' } },
    ],
  },
  {
    id: 'react-nextjs',
    name: 'React / Next.js Website',
    shortName: 'React / Next.js',
    tech: 'React, Next.js',
    icon: 'react',
    tagline: 'Modern, lightning-fast websites with smooth animations and top SEO scores.',
    marketPrice: '₹15,000 – ₹75,000',
    specs: [{ key: 'pages', label: 'Pages' }],
    features: [
      { label: 'Smooth animations', from: 1 },
      { label: 'Mobile responsive design', from: 1 },
      { label: 'Deployment on Vercel (free tier)', from: 1 },
      { label: 'Blog', from: 2 },
      { label: 'SEO setup', from: 2 },
      { label: 'Dark / light mode', from: 2 },
      { label: 'Working contact form', from: 2 },
      { label: 'Headless CMS (edit content yourself)', from: 3 },
      { label: 'Admin panel', from: 3 },
      { label: 'Analytics', from: 3 },
      { label: '95+ Lighthouse score', from: 3 },
    ],
    plans: [
      { id: 'basic', name: 'Basic', tier: 1, price: 3999, delivery: '4–5 days', revisions: '2', specs: { pages: 'Single page' } },
      { id: 'standard', name: 'Standard', tier: 2, price: 7999, popular: true, delivery: '8–10 days', revisions: '3', specs: { pages: 'Multi-page (Next.js)' } },
      { id: 'advanced', name: 'Advanced', tier: 3, price: 13999, delivery: '15–20 days', revisions: 'Unlimited*', specs: { pages: 'Multi-page + CMS' } },
    ],
  },
  {
    id: 'full-stack',
    name: 'Full Stack Web App',
    shortName: 'Full Stack',
    tech: 'React + Node.js + Database',
    icon: 'layers',
    tagline: 'Custom web applications, dashboards and SaaS products built end to end.',
    marketPrice: '₹60,000 – ₹5,00,000',
    paymentTerms: 'milestones', // 40 / 30 / 30 instead of 50 / 50
    specs: [
      { key: 'modules', label: 'Modules' },
      { key: 'support', label: 'Free support' },
    ],
    features: [
      { label: 'Login / signup', from: 1 },
      { label: 'CRUD operations', from: 1 },
      { label: 'Admin panel', from: 1 },
      { label: 'Deployment', from: 1 },
      { label: 'Role-based access', from: 2 },
      { label: 'Payment gateway', from: 2 },
      { label: 'Dashboard & reports', from: 2 },
      { label: 'Email / SMS notifications', from: 2 },
      { label: 'API documentation', from: 2 },
      { label: 'Multi-tenant SaaS', from: 3 },
      { label: 'Real-time features', from: 3 },
      { label: 'AWS cloud setup (you pay AWS directly)', from: 3 },
      { label: 'CI/CD pipeline', from: 3 },
      { label: 'Scalable architecture', from: 3 },
    ],
    plans: [
      { id: 'starter', name: 'Starter MVP', tier: 1, price: 14999, delivery: '3 weeks', revisions: '3', specs: { modules: 'Up to 5', support: '1 month' } },
      { id: 'business', name: 'Business', tier: 2, price: 34999, popular: true, delivery: '5–6 weeks', revisions: '5', specs: { modules: 'Up to 12', support: '2 months' } },
      { id: 'enterprise', name: 'Enterprise / SaaS', tier: 3, price: 69999, priceSuffix: '+', delivery: '8+ weeks', revisions: 'Unlimited*', specs: { modules: 'Custom', support: '3 months' } },
    ],
  },
];

/** Derive each plan's included / not-included lists from the category features. */
export const categories = rawCategories.map((category) => ({
  ...category,
  plans: category.plans.map((plan) => ({
    popular: false,
    priceSuffix: '',
    ...plan,
    marketPrice: category.marketPrice,
    features: category.features.filter((f) => f.from <= plan.tier).map((f) => f.label),
    notIncluded: category.features.filter((f) => f.from > plan.tier).map((f) => f.label),
  })),
}));

/** Flat list of every plan, tagged with its category id. */
export const plans = categories.flatMap((c) => c.plans.map((p) => ({ ...p, categoryId: c.id })));

/* ------------------------------------------------------------------ */
/* Add-ons                                                             */
/* ------------------------------------------------------------------ */

export const addons = [
  // Labour only — e.g. domain/hosting and email plans are bought by you; I set them up.
  { id: 'domain-hosting', name: 'Domain + hosting setup', detail: 'Setup only — you buy the plan', price: 499, unit: '', icon: 'globe' },
  { id: 'extra-page', name: 'Extra page', price: 299, unit: 'page', quantity: true, icon: 'file' },
  { id: 'business-email', name: 'Business email setup', detail: 'Setup only', price: 299, unit: '', icon: 'mail' },
  { id: 'logo', name: 'Logo design', price: 799, unit: '', icon: 'palette' },
  { id: 'content-writing', name: 'Content writing', price: 149, unit: 'page', quantity: true, icon: 'pen-tool' },
  { id: 'seo', name: 'On-page SEO setup', price: 999, unit: '', icon: 'search' },
  { id: 'maintenance', name: 'Monthly maintenance', price: 499, unit: 'month', icon: 'wrench' },
  { id: 'bug-fix', name: 'Bug fix / small changes', price: 149, unit: '', from: true, icon: 'zap' },
];

/* ------------------------------------------------------------------ */
/* Offer                                                               */
/* ------------------------------------------------------------------ */

export const offer = {
  enabled: true,
  title: 'Launch Offer',
  text: 'Free domain, hosting & business email setup on all Standard & Advanced plans',
  endDate: '2027-01-31', // YYYY-MM-DD — the banner hides automatically after this date (end of day, IST)
  minTier: 2, // applies to tier 2 & 3 plans (Standard/Advanced, Business/Enterprise)
  freeAddons: ['domain-hosting', 'business-email'], // these add-ons become free on eligible plans
  badge: 'Free domain, hosting & email setup',
  endsIn: 'Ends in',
  units: { days: 'days', hours: 'hrs', minutes: 'mins' },
};

/* ------------------------------------------------------------------ */
/* Payment terms                                                       */
/* ------------------------------------------------------------------ */

export const payment = {
  eyebrow: 'Payment terms',
  title: 'Simple, safe payments',
  schedules: {
    standard: {
      label: 'All website plans',
      milestones: [
        { percent: 50, label: 'Advance to start' },
        { percent: 50, label: "On delivery — after you're happy" },
      ],
    },
    milestones: {
      label: 'Full stack web apps',
      milestones: [
        { percent: 40, label: 'Advance to start' },
        { percent: 30, label: 'Mid-project milestone' },
        { percent: 30, label: 'On delivery' },
      ],
    },
  },
  methodsLabel: 'Accepted',
  methods: [
    { label: 'UPI', icon: 'smartphone' },
    { label: 'Bank transfer', icon: 'landmark' },
    { label: 'Razorpay', icon: 'credit-card' },
  ],
  // 'exclusive' → "Prices exclusive of GST"; 'none' → "No hidden charges".
  gstMode: 'none',
  gstNotes: {
    exclusive: 'Prices are exclusive of GST.',
    none: 'No hidden charges — you pay only for development. Third-party costs are paid directly, at actual cost.',
  },
};

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    q: 'What is NOT included in the price?',
    a: 'Only third-party costs: domain name, hosting or cloud server, premium themes/plugins, paid APIs, SMS/email services and payment-gateway fees. You pay these directly to the provider at actual cost — I never add a margin on them.',
  },
  {
    q: "What's included in each plan?",
    a: 'Every plan lists exactly what you get — pages, features, delivery time and revisions. Use "Compare all features" to see plans side by side. Anything not listed can be added as an add-on or quoted separately.',
  },
  {
    q: 'Is domain and hosting included in the price?',
    a: 'No — my prices cover development only. You buy the domain and hosting in your own name (so you always own them) and pay the provider directly at actual cost. I help you pick a good plan and set everything up; setup is free on Standard & Advanced plans during the launch offer. React / Next.js sites can usually run on Vercel’s free tier.',
  },
  {
    q: 'How many revisions do I get?',
    a: 'Basic plans include 2 rounds, Standard plans 3, and Advanced plans unlimited revisions within the agreed scope (*new pages or features are quoted separately).',
  },
  {
    q: 'What if I need changes after launch?',
    // {addon:<id>} placeholders are filled with live prices from `addons` above.
    a: 'Every project includes free support for bugs after launch. For new changes, choose monthly maintenance ({addon:maintenance}/month) or pay per change, starting from {addon:bug-fix}.',
  },
  {
    q: 'Will I own the website and code?',
    a: 'Yes — 100%. After the final payment you get full ownership of the code, design and content. Domain, hosting and other accounts are created in your name from day one.',
  },
  {
    q: 'How long does it take?',
    a: 'Delivery time is shown on every plan — from 3 days for a basic website to 8+ weeks for a large web app. The timeline starts once I receive the advance and your content.',
  },
  {
    q: 'Can I upgrade my plan later?',
    a: 'Of course. You only pay the difference between plans, and nothing you already have is lost.',
  },
  {
    q: 'Do you offer EMI or part payments?',
    a: 'You pay just 50% to start and 50% on delivery (40/30/30 milestones for web apps). For larger projects we can split payments further — just ask.',
  },
];

/* ------------------------------------------------------------------ */
/* Page copy                                                           */
/* ------------------------------------------------------------------ */

export const pricingPage = {
  seo: {
    title: `Affordable Website Development Pricing in Delhi | ${NAME}`,
    description:
      `Affordable website development in Delhi — static, WordPress, e-commerce, React / Next.js and full-stack web apps. Websites from ${inr(Math.min(...rawCategories.flatMap((c) => c.plans.map((p) => p.price))))}. Development cost only, pay 50% to start.`,
    path: '/pricing',
  },
  // Shown near the plans, on cards and in summaries: prices are development cost only.
  devCostNote: {
    title: 'Prices cover development only',
    text: 'Third-party costs are paid by you directly, at actual cost — and every account stays in your name:',
    items: ['Domain name', 'Hosting / cloud server', 'Premium themes & plugins', 'Paid APIs, SMS & email', 'Payment gateway fees'],
    short: 'Development cost only',
  },
  hero: {
    badge: 'Affordable • Transparent • No Hidden Charges',
    title: 'Premium Websites at Prices Everyone Can Afford',
    subtitle: "Starting at just {minPrice} — development only, no hidden charges. Pay 50% to start, 50% after you're happy.",
    primaryCta: { label: 'See plans', target: 'plans', icon: 'arrow-down' },
    secondaryCta: { label: 'Free consultation', icon: 'message' },
  },
  tabsLabel: 'Website categories',
  plansHeading: { eyebrow: 'Plans', title: 'Pick a plan that fits' },
  card: {
    startingFrom: 'Starting from',
    marketPrice: 'Market price:',
    delivery: 'Delivery',
    revisions: 'Revisions',
    included: "What's included",
    notIncluded: 'Not included',
    choose: 'Choose Plan',
    whatsapp: 'Chat on WhatsApp',
    popular: 'Most Popular',
    customise: 'Customise with add-ons',
    whatsappMessage: "Hi, I'm interested in the {category} – {plan} plan ({price})",
  },
  revisionsNote: '*Unlimited revisions within the agreed scope.',
  compare: {
    show: 'Compare all features',
    hide: 'Hide comparison',
    caption: 'Feature comparison for {category}',
    feature: 'Feature',
    price: 'Price',
    delivery: 'Delivery',
    revisions: 'Revisions',
    included: 'Included',
    notIncluded: 'Not included',
  },
  addons: {
    eyebrow: 'Add-ons',
    title: 'Customise & estimate your total',
    subtitle: 'Pick a plan and any extras — your estimate updates live.',
    planLabel: 'Selected plan',
    planPlaceholder: 'Choose a plan to estimate',
    free: 'Free',
    perUnit: '/ {unit}',
    fromLabel: 'from',
    decrease: 'Decrease {name}',
    increase: 'Increase {name}',
    quantity: '{name} quantity',
  },
  quoteBar: {
    plan: 'Selected plan',
    addons: '{count} add-ons',
    noAddons: 'No add-ons',
    total: 'Estimated total (development)',
    cta: 'Get This Quote',
    clear: 'Clear selection',
  },
  custom: {
    title: 'Need something different?',
    text: 'Get a FREE consultation & custom quote for your exact requirements — no obligation.',
    cta: 'Get a free consultation',
    icon: 'sparkles',
  },
  trust: [
    { title: '50% advance only', icon: 'wallet' },
    { title: 'Free 1-month support', icon: 'headphones' },
    { title: 'On-time delivery', icon: 'clock' },
    { title: '24-hr reply', icon: 'message' },
    { title: '100% ownership of code', icon: 'key' },
  ],
  faq: { eyebrow: 'FAQ', title: 'Questions, answered' },
  finalCta: {
    title: 'Ready to get your website?',
    titleAccent: "Let's start today.",
    primary: { label: 'Choose a Plan', target: 'plans' },
    secondary: { label: 'Contact Me', target: 'contact' },
  },
};

/** Labels for the home-page pricing teasers (hero + services). */
export const pricingTeaser = {
  hero: { text: 'Websites from {minPrice}', cta: 'View Pricing' },
  services: {
    eyebrow: 'Transparent pricing',
    title: 'Clear prices. No surprises.',
    subtitle: 'Budget-friendly, fixed-price plans — development cost only, no hidden charges. Pay 50% to start, the rest when you are happy.',
    from: 'from',
    market: 'Market',
    cta: 'View Pricing',
  },
};

/** Options the contact form adds beside the pricing categories. */
export const extraServices = [
  { id: 'custom', name: 'Custom Project' },
  { id: 'other', name: 'Other' },
];
