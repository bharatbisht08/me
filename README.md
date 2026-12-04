# Bharat Bisht — Developer Portfolio

A one-page developer portfolio built with **React 18, Vite, Tailwind CSS 3 and Framer Motion**.
Dark, fast and accessible, and every piece of text comes from one data file.

## Quick start

Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Editing content

**All text, links and settings live in [`src/data/portfolio.js`](src/data/portfolio.js).**
Components never hardcode copy, so you don't need to touch any component to update the site.

| What you want to change              | Key in `portfolio.js`                        |
| ------------------------------------ | -------------------------------------------- |
| Name, email, phone, socials, photo   | `personal` (+ constants at the top)          |
| "Available for work" badge           | `availability.isAvailable`                   |
| Hero headline, typed roles, buttons  | `hero`                                       |
| Hero numbers                         | `stats`                                      |
| Section titles / subtitles           | `sections`                                   |
| About text, quick facts, values      | `about`                                      |
| Skills, levels, categories           | `skills`                                     |
| Work history & education             | `experience`                                 |
| Work areas & live projects           | `projects.workAreas`, `projects.live`        |
| Services, process, trust points      | `services`                                   |
| Testimonials, "companies" row        | `testimonials`                               |
| Contact cards, form labels, errors   | `contact`                                    |
| SEO title, description, OG image     | `meta`                                       |
| Footer, 404 page, misc. UI labels    | `footer`, `notFound`, `ui`                   |

### Conventions

- **Highlight text:** wrap words in `**double asterisks**`, e.g. `"Cut load time by **40%**"`.
- **Icons** are referenced by name (`'mail'`, `'github'`, …). UI icons are registered in
  `src/components/ui/Icon.jsx`; tech logos in `src/components/ui/TechIcon.jsx`.
- **Dates** in `experience` use `'YYYY-MM'` (or `'YYYY'`). `end: null` means "Present",
  and durations are calculated automatically.
- **Empty values hide UI.** A social link with `href: ''` isn't shown, a company without
  `url` isn't linked, and a service without `price` shows "Get a quote".

### Sample content (important)

Items marked `sample: true` (currently the **testimonials**) are visible in
`npm run dev` with a "Sample" badge, but are **automatically removed from production
builds**. A section with nothing real in it hides itself. Replace them with real entries
and delete `sample: true` before deploying.

### Images

Put images in `public/` and reference them from the data file with a leading slash
(e.g. `avatar: '/bharat.webp'`). Use **WebP**; all images are lazy-loaded.

- Profile photo: `personal.avatar` (4:5 portrait, ~800×1000).
- Live project screenshots: `projects.live.items[].image` (desktop, 1440×900) and
  `mobileImage` (phone, 390×844 @2x) in `public/projects/`. Without them, a generated app
  mockup is shown. To add a project, add an entry with `category: 'lending'` or
  `'wordpress'` (add `lmsUrl` for a lending platform's LMS).
- Social share image: `public/og-image.png` (1200×630). A generated placeholder is included.

## Live projects page

`/projects` lists every live project (with filters, details and a "connect" block); the
home page shows a compact preview — work areas as small tiles plus the projects marked
`featured: true` in `projects.live.items` — and links to the full page.

- Shareable links: `/projects?category=lending`, `/projects?project=salaryontime`
  (opens that project's details; the back button closes it).
- Stats (live projects, lending platforms, LMS systems, WordPress sites) are counted
  from the data automatically.
- Page copy and SEO live in `projects.page` in `portfolio.js`.

## Pricing page

`/pricing` is a separate page (react-router). **All prices live in
[`src/data/pricing.js`](src/data/pricing.js)**: categories, plans, add-ons, the launch
offer, payment terms, FAQs and the page copy. Change a price there and it updates on the
pricing page, the quote calculator, the contact form and the home-page teasers.

- **Plans**: each category lists its features once with the tier they start at; each
  plan's `features[]` / `notIncluded[]` and the comparison table are derived from that.
- **Offer**: set `offer.endDate` (YYYY-MM-DD). The banner and countdown hide
  automatically after that date, and the add-ons in `offer.freeAddons` (setup work) become free on Standard/Advanced plans.
- **Development cost only**: plan and add-on prices are labour only; third-party costs (domain, hosting, themes/plugins, paid APIs, gateway fees) are paid by the client at actual cost — see `pricingPage.devCostNote`.
- **GST note**: `payment.gstMode` is `'exclusive'` ("Prices exclusive of GST") or `'none'`
  ("No hidden charges").
- **Shareable tabs**: `/pricing?category=wordpress-ecommerce`.

"Choose Plan" and "Get This Quote" open the home page contact form pre-filled:

```
/?service=<categoryId>&plan=<planId>&addons=logo,extra-page:3#contact
```

The contact form reads these params, scrolls to `#contact`, selects the service, plan and
add-ons, and shows a live "Selected plan summary" with the estimated total.

## Connecting the contact form

The form is UI-only for now. Submission goes through a single function:

**[`src/services/contactService.js`](src/services/contactService.js) → `sendContactMessage(payload)`**

It currently waits 1.5 s and resolves. Replace its body with a real request. It must
**resolve on success** and **throw on failure**; the form already handles both states.

```js
export async function sendContactMessage(payload) {
  const res = await fetch(import.meta.env.VITE_CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Contact request failed: ${res.status}`);
  return res.json();
}
```

`payload` = `{ name, email, phone (+91…), company, interest, service, serviceName, plan,
planName, planPrice, addons[], estimatedTotal, budget, timeline, message }` — see the JSDoc
in `contactService.js`.
Works with your own API, a serverless function, Formspree, Web3Forms, EmailJS, etc.
Put secrets/URLs in `.env.local` (git-ignored) as `VITE_…` variables.

## Project structure

```
src/
  components/
    ui/          Reusable primitives (Button, Badge, Card, Tabs, Modal, form fields…)
    layout/      Navbar, Footer, SEO, intro loader, scroll progress, floating actions, 404
    sections/    Hero, About, Skills, Experience, Projects, Services, Testimonials, Contact
  data/          portfolio.js — all content
  hooks/         useActiveSection, useFocusTrap, useTypewriter, …
  services/      contactService.js — form submission (connect your API here)
  utils/         class merging, scrolling, SEO tag builder, dates, clipboard…
```

## Built-in quality features

- **SEO:** title, description, keywords, Open Graph, Twitter card, canonical and JSON-LD
  are generated from `meta`, written into `index.html` at build time (so link previews work
  without JavaScript) and kept in sync at runtime by `react-helmet-async`.
- **Accessibility:** semantic landmarks, a single `h1`, skip link, visible focus rings,
  labelled form fields with inline errors, focus-trapped modal, 44px touch targets on mobile,
  WCAG AA colour contrast, `prefers-reduced-motion` respected everywhere.
- **Performance:** below-the-fold sections are code-split with `React.lazy`, images are
  lazy-loaded, and animations use transform/opacity only.
- **Routing & 404:** `/`, `/projects` and `/pricing` (react-router); anything else renders the custom
  404 page. Configure your host to serve `index.html` for unknown paths (Netlify:
  `/* /index.html 200`; Vercel does this for SPAs; GitHub Pages: copy `index.html` to
  `404.html`). The build also writes `dist/pricing/index.html` and `dist/projects/index.html`
  with each page's own SEO tags, so shared links get the right preview.

## Themes & design tokens

**Light is the default theme.** Dark is used only when a visitor picks it with the toggle
(saved in `localStorage` under `theme`). The system preference is deliberately ignored.

- **Tokens** are CSS variables in [`src/index.css`](src/index.css): light values on `:root`, dark
  values on `.dark`. [`tailwind.config.js`](tailwind.config.js) maps them to utilities as
  `rgb(var(--token) / <alpha-value>)`, so classes like `bg-bg-surface` or `border-border/60`
  work in both themes. To change a colour, edit the variable, not the components.
- **Theme logic** lives in [`src/context/ThemeContext.jsx`](src/context/ThemeContext.jsx)
  (`useTheme()` → `{ theme, toggleTheme }`). An inline script in `index.html` applies the
  saved theme before anything renders, so there is no flash.
- **"Light scatter" switch:** the new theme spreads from the toggle as an expanding circle
  (View Transitions API), with golden rays when switching to light and a moonlight ripple
  and stars when switching to dark (`ThemeBurst.jsx`). Browsers without View Transitions
  use a clip-path overlay (`ThemeRevealFallback.jsx`). With `prefers-reduced-motion`, the
  theme switches instantly.

Some token values were chosen for WCAG AA contrast:
- **`accent-fg`** is used for indigo text: `#4F46E5` in light and `#818CF8` in dark
  (`#6366F1` is only 4.3:1 as text on light backgrounds).
- **`success`** is `#15803D` in light, since `#22C55E` text on white is 2.2:1.
- **`fg-muted`** is `#85858F` in dark.
- **Solid buttons** use `accent-solid` behind white text.
