import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { pricingTeaser } from '@/data/pricing';
import { fillPrices } from '@/utils/pricing';
import { fadeUp, stagger } from '@/utils/motion';
import { scrollToSection } from '@/utils/scroll';
import useIntro from '@/hooks/useIntro';
import useTypewriter from '@/hooks/useTypewriter';
import { AnimatedCounter, Badge, Button, Container, Icon, SocialLinks } from '@/components/ui';
import HeroCodeCard from './HeroCodeCard';

export default function Hero() {
  const { personal, availability, hero, stats } = portfolio;
  // Hold the entrance animations until the intro screen has gone.
  const ready = useIntro();
  const play = ready ? 'visible' : 'hidden';
  const typed = useTypewriter(hero.roles, { enabled: ready });
  // Reserve space for the longest role so the layout never jumps while typing.
  const longestRole = hero.roles.reduce((a, b) => (b.length > a.length ? b : a), '');

  const scrollDown = () => {
    if (!scrollToSection(hero.scrollTarget)) {
      window.scrollTo({ top: window.innerHeight - 64, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      {/* ---------- Background ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial-fade absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[120px] dark:bg-accent/20 lg:left-[30%]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      {/* ---------- Content ---------- */}
      <Container className="flex flex-1 flex-col justify-center py-12 md:py-16 lg:py-10">
        <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] xl:gap-20">
          {/* Left column */}
          <motion.div initial="hidden" animate={play} variants={stagger(0.09, 0.1)}>
            <motion.div variants={fadeUp}>
              <Badge
                variant={availability.isAvailable ? 'success' : 'default'}
                size="md"
                dot
                pulse={availability.isAvailable}
              >
                {availability.isAvailable ? availability.label : availability.unavailableLabel}
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 font-heading text-[2.5rem] font-semibold leading-[1.05] tracking-tightest sm:text-6xl lg:text-[3.25rem] xl:text-6xl"
            >
              <span className="block">
                {hero.greeting} {personal.name}
              </span>
              {/* Typing role. Screen readers get the full list once, not every keystroke. */}
              <span className="sr-only">{hero.roles.join(', ')}</span>
              <span aria-hidden="true" className="mt-1 grid">
                <span className="invisible col-start-1 row-start-1">{longestRole}</span>
                <span className="col-start-1 row-start-1 bg-gradient-to-b from-fg-secondary to-fg-muted bg-clip-text text-transparent">
                  {typed}
                  <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-caret rounded-full bg-accent align-baseline" />
                </span>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg"
            >
              {hero.valueProp}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
              <Button size="lg" scrollTo={hero.ctas.hire.target} rightIcon={hero.ctas.hire.icon}>
                {hero.ctas.hire.label}
              </Button>
              <Button size="lg" variant="secondary" scrollTo={hero.ctas.work.target}>
                {hero.ctas.work.label}
              </Button>
              <Button
                size="lg"
                variant="ghost"
                href={personal.resumeUrl}
                download
                leftIcon={hero.ctas.cv.icon}
                className="px-4"
              >
                {hero.ctas.cv.label}
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                  {hero.socialsLabel}
                </span>
                <span className="h-px w-8 bg-border" aria-hidden="true" />
                <SocialLinks links={personal.socials} />
              </div>
              {/* Pricing teaser → /pricing */}
              <Link
                to="/pricing"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-bg-surface/70 py-1.5 pl-2 pr-3.5 text-sm shadow-card backdrop-blur transition-colors hover:border-accent/50"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-success/15 text-success">
                  <Icon name="tag" size={14} />
                </span>
                <span className="text-fg-secondary">{fillPrices(pricingTeaser.hero.text)}</span>
                <span className="flex items-center gap-1 font-medium text-accent-fg">
                  {pricingTeaser.hero.cta}
                  <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right column (desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            {ready && <HeroCodeCard
              card={hero.codeCard}
              tags={hero.floatingTags}
              statusLabel={availability.shortLabel}
            />}
          </motion.div>
        </div>

        {/* ---------- Stats ---------- */}
        <motion.dl
          initial="hidden"
          animate={play}
          variants={stagger(0.08, 0.6)}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-4 lg:mt-14"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="flex flex-col gap-1 bg-bg-surface/80 px-5 py-5 backdrop-blur md:px-6"
            >
              <dt className="order-2 text-xs text-fg-muted sm:text-sm">{stat.label}</dt>
              <dd className="order-1 font-heading text-3xl font-semibold tracking-tight tabular-nums text-fg md:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  enabled={ready}
                />
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>

      {/* ---------- Scroll indicator ---------- */}
      <motion.button
        type="button"
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="group mx-auto mb-5 hidden flex-col items-center gap-2 rounded-btn text-fg-muted transition-colors hover:text-fg-secondary md:flex"
      >
        <span className="relative flex h-9 w-[22px] justify-center rounded-full border border-border-strong transition-colors group-hover:border-fg-muted">
          <motion.span
            className="mt-1.5 h-1.5 w-1 rounded-full bg-accent-hover"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">{hero.scrollLabel}</span>
      </motion.button>
    </section>
  );
}
