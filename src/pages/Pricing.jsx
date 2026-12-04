import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { categories, faqs, pricingPage } from '@/data/pricing';
import { whatsappLink } from '@/utils/clipboard';
import { interpolate } from '@/utils/format';
import { EASE_OUT_EXPO, fadeUp, stagger } from '@/utils/motion';
import { contactLink, estimate, fillPrices, formatPlanPrice, getCategory, getPlan } from '@/utils/pricing';
import { scrollToSection } from '@/utils/scroll';
import useIntro from '@/hooks/useIntro';
import Seo from '@/components/layout/Seo';
import { Badge, Button, Container, Icon, Reveal, Tabs } from '@/components/ui';
import OfferBanner from '@/components/pricing/OfferBanner';
import PlanCard from '@/components/pricing/PlanCard';
import CompareTable from '@/components/pricing/CompareTable';
import AddonsCalculator from '@/components/pricing/AddonsCalculator';
import QuoteBar from '@/components/pricing/QuoteBar';
import FaqAccordion from '@/components/pricing/FaqAccordion';
import PaymentTerms from '@/components/pricing/PaymentTerms';

const copy = pricingPage;

function PartHeading({ eyebrow, title, subtitle, center }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : ''}>
      <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
        <span className="text-fg-muted">//</span> {eyebrow}
      </p>
      <h2 className="text-balance font-heading text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-fg-secondary md:text-lg">{subtitle}</p>}
    </div>
  );
}

export default function Pricing() {
  const navigate = useNavigate();
  const ready = useIntro();
  const [params, setParams] = useSearchParams();

  // Selected tab lives in the URL (?category=wordpress-ecommerce) so it can be shared.
  const categoryId = getCategory(params.get('category')) ? params.get('category') : categories[0].id;
  const category = getCategory(categoryId);
  const setCategory = (id) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('category', id);
        return next;
      },
      { replace: true },
    );

  const [compareOpen, setCompareOpen] = useState(false);
  const [selection, setSelection] = useState(null); // { categoryId, planId }
  const [addonQty, setAddonQty] = useState({}); // add-on id → quantity

  const selectedCategory = selection ? getCategory(selection.categoryId) : null;
  const selectedPlan = selection ? getPlan(selection.categoryId, selection.planId) : null;
  const quote = useMemo(() => estimate(selectedPlan, addonQty), [selectedPlan, addonQty]);

  const tabs = categories.map((c) => ({ id: c.id, label: c.shortName, icon: c.icon }));
  const whatsappNumber = portfolio.contact.whatsapp.number;

  const choose = (cat, plan) => navigate(contactLink({ service: cat.id, plan: plan.id, addons: addonQty }));
  const customise = (cat, plan) => {
    setSelection({ categoryId: cat.id, planId: plan.id });
    requestAnimationFrame(() => scrollToSection('addons'));
  };
  const getQuote = () =>
    selection && navigate(contactLink({ service: selection.categoryId, plan: selection.planId, addons: addonQty }));

  const play = ready ? 'visible' : 'hidden';

  return (
    <>
      <Seo overrides={copy.seo} />

      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden pb-10 pt-32 md:pb-14 md:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid mask-radial-fade absolute inset-0 opacity-70" />
          <div className="absolute left-1/2 top-[-15%] h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[120px] dark:bg-accent/20" />
        </div>
        <Container>
          <motion.div
            initial="hidden"
            animate={play}
            variants={stagger(0.08, 0.05)}
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
          >
            <motion.div variants={fadeUp}>
              <Badge variant="accent" size="md" dot>
                {copy.hero.badge}
              </Badge>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mt-6 text-balance font-heading text-[2.25rem] font-semibold leading-[1.08] tracking-tightest sm:text-5xl md:text-6xl"
            >
              {copy.hero.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg">
              {fillPrices(copy.hero.subtitle)}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" scrollTo={copy.hero.primaryCta.target} rightIcon={copy.hero.primaryCta.icon}>
                {copy.hero.primaryCta.label}
              </Button>
              <Button size="lg" variant="secondary" to={contactLink({ service: 'custom' })} leftIcon={copy.hero.secondaryCta.icon}>
                {copy.hero.secondaryCta.label}
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <Container>
        {/* ---------- Offer ---------- */}
        <Reveal>
          <OfferBanner />
        </Reveal>

        {/* ---------- Plans ---------- */}
        <section id="plans" aria-labelledby="plans-heading" className="pt-16 md:pt-20">
          <Reveal className="mb-8 flex flex-col gap-6">
            <div>
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
                <span className="text-fg-muted">//</span> {copy.plansHeading.eyebrow}
              </p>
              <h2 id="plans-heading" className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                {copy.plansHeading.title}
              </h2>
            </div>
            <Tabs
              tabs={tabs}
              value={categoryId}
              onChange={setCategory}
              layoutId="pricing-category-pill"
              label={copy.tabsLabel}
              idPrefix="pricing"
              scrollable
            />
          </Reveal>

          <div id="pricing-panel" role="tabpanel" aria-labelledby={`pricing-tab-${categoryId}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={categoryId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              >
                <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-fg">{category.name}</h3>
                    <p className="mt-1 max-w-2xl text-sm text-fg-secondary">{category.tagline}</p>
                  </div>
                  <p className="shrink-0 text-sm text-fg-muted">
                    {copy.card.marketPrice} <span className="font-medium text-fg-secondary">{category.marketPrice}</span>
                  </p>
                </div>

                <ul className="grid items-stretch gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
                  {category.plans.map((plan, i) => (
                    <PlanCard
                      key={plan.id}
                      index={i}
                      category={category}
                      plan={plan}
                      whatsappHref={whatsappLink(
                        whatsappNumber,
                        interpolate(copy.card.whatsappMessage, {
                          category: category.name,
                          plan: plan.name,
                          price: formatPlanPrice(plan),
                        }),
                      )}
                      onChoose={() => choose(category, plan)}
                      onCustomise={() => customise(category, plan)}
                    />
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Development-only note */}
          <Reveal className="mt-10">
            <div className="flex flex-col gap-3 rounded-card border border-border bg-bg-surface p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-accent/10 text-accent-fg">
                <Icon name="code" size={17} />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-fg">{copy.devCostNote.title}</p>
                <p className="mt-0.5 text-sm text-fg-secondary">{copy.devCostNote.text}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {copy.devCostNote.items.map((item) => (
                    <li key={item} className="rounded-full border border-border bg-bg/60 px-3 py-1 text-xs text-fg-secondary">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Compare */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => setCompareOpen((v) => !v)}
              aria-expanded={compareOpen}
              aria-controls="compare-table"
              rightIcon={<Icon name="chevron-down" size={16} className={compareOpen ? "rotate-180 transition-transform" : "transition-transform"} />}
            >
              {compareOpen ? copy.compare.hide : copy.compare.show}
            </Button>
            <p className="text-xs text-fg-muted">{copy.revisionsNote}</p>
          </div>
          <AnimatePresence initial={false}>
            {compareOpen && (
              <motion.div
                id="compare-table"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="overflow-hidden"
              >
                <div className="pt-6">
                  <CompareTable category={category} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ---------- Add-ons & calculator ---------- */}
        <section id="addons" aria-labelledby="addons-heading" className="pt-24 md:pt-28">
          <Reveal className="mb-8">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg">
              <span className="text-fg-muted">//</span> {copy.addons.eyebrow}
            </p>
            <h2 id="addons-heading" className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              {copy.addons.title}
            </h2>
            <p className="mt-3 text-base text-fg-secondary md:text-lg">{copy.addons.subtitle}</p>
          </Reveal>
          <Reveal>
            <AddonsCalculator
              plan={selectedPlan}
              planKey={selection ? `${selection.categoryId}:${selection.planId}` : ''}
              onPlanChange={(key) => {
                if (!key) return setSelection(null);
                const [c, p] = key.split(':');
                return setSelection({ categoryId: c, planId: p });
              }}
              selected={addonQty}
              onChange={setAddonQty}
            />
          </Reveal>
        </section>

        {/* ---------- Custom project ---------- */}
        <Reveal className="pt-20">
          <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-accent/60 via-border to-border/40 p-px">
            <div className="relative flex flex-col gap-6 rounded-[11px] bg-bg-surface p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-btn bg-accent/10 text-accent-fg ring-1 ring-inset ring-accent/25">
                  <Icon name={copy.custom.icon} size={22} />
                </span>
                <div>
                  <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">{copy.custom.title}</h2>
                  <p className="mt-1.5 max-w-xl text-fg-secondary">{copy.custom.text}</p>
                </div>
              </div>
              <Button to={contactLink({ service: 'custom' })} size="lg" rightIcon="arrow-right" className="relative shrink-0">
                {copy.custom.cta}
              </Button>
            </div>
          </div>
        </Reveal>

        {/* ---------- Trust ---------- */}
        <Reveal className="pt-16">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
            {copy.trust.map((t, i) => (
              <li
                key={t.title}
                className={`flex items-center gap-3 bg-bg-surface px-4 py-4 sm:px-5 ${i === copy.trust.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-success/10 text-success">
                  <Icon name={t.icon} size={17} />
                </span>
                <span className="text-sm font-medium text-fg">{t.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* ---------- Payment terms ---------- */}
        <Reveal className="pt-16">
          <PaymentTerms />
        </Reveal>

        {/* ---------- FAQ ---------- */}
        <section aria-labelledby="faq-heading" className="pt-24 md:pt-28">
          <Reveal className="mb-8">
            <PartHeading eyebrow={copy.faq.eyebrow} title={<span id="faq-heading">{copy.faq.title}</span>} center />
          </Reveal>
          <Reveal className="mx-auto max-w-3xl">
            <FaqAccordion items={faqs} />
          </Reveal>
        </section>

        {/* ---------- Final CTA ---------- */}
        <Reveal className="py-24 md:py-28">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="text-balance font-heading text-4xl font-semibold leading-[1.08] tracking-tightest sm:text-5xl">
              {copy.finalCta.title}{' '}
              <span className="bg-gradient-to-b from-fg-secondary to-fg-muted bg-clip-text text-transparent">
                {copy.finalCta.titleAccent}
              </span>
            </h2>
            <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Button size="lg" scrollTo={copy.finalCta.primary.target} rightIcon="arrow-up">
                {copy.finalCta.primary.label}
              </Button>
              <Button size="lg" variant="secondary" to={contactLink()} leftIcon="message">
                {copy.finalCta.secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Keeps the page end clear of the sticky quote bar. */}
        <div aria-hidden="true" style={{ height: 'var(--floating-offset, 0px)' }} />
      </Container>

      <QuoteBar
        category={selectedCategory}
        plan={selectedPlan}
        quote={quote}
        onGetQuote={getQuote}
        onClear={() => {
          setSelection(null);
          setAddonQty({});
        }}
      />
    </>
  );
}
