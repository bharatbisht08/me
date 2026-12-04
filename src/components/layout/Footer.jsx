import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { interpolate } from '@/utils/format';
import { fadeUp, stagger } from '@/utils/motion';
import { scrollToTop } from '@/utils/scroll';
import useGoToSection from '@/hooks/useGoToSection';
import { Badge, Button, Container, Icon, SocialLinks } from '@/components/ui';
import Logo from './Logo';

const PAGES_WITH_OWN_CTA = ['/pricing', '/projects'];

export default function Footer() {
  const { personal, availability, navigation, footer } = portfolio;
  const { cta } = footer;
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const goToSection = useGoToSection();

  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* ---------- Closing CTA (pages with their own CTA skip it) ---------- */}
      {!PAGES_WITH_OWN_CTA.includes(pathname) && (
      <div className="relative isolate">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-dots mask-radial-fade absolute inset-0 opacity-60" />
          <div className="absolute left-1/2 top-1/2 h-[320px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[110px] dark:bg-accent/15" />
        </div>

        <Container className="py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger(0.08)}
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-fg"
            >
              <span className="text-fg-muted">//</span> {cta.eyebrow}
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-balance text-4xl font-semibold leading-[1.08] tracking-tightest sm:text-5xl md:text-6xl"
            >
              {cta.title}{' '}
              <span className="bg-gradient-to-b from-fg-secondary to-fg-muted bg-clip-text text-transparent">
                {cta.titleAccent}
              </span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-fg-secondary md:text-lg"
            >
              {cta.subtitle}
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <Button size="lg" scrollTo={cta.primary.target} rightIcon={cta.primary.icon}>
                {cta.primary.label}
              </Button>
              <Button size="lg" variant="secondary" href={cta.secondary.href} leftIcon={cta.secondary.icon}>
                {cta.secondary.label}
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </div>
      )}

      {/* ---------- Bottom ---------- */}
      <div className="border-t border-border bg-bg-surface/40">
        <Container className="py-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto] md:gap-12">
            {/* Brand */}
            <div className="max-w-sm space-y-4">
              <Logo />
              <p className="text-sm leading-relaxed text-fg-secondary">{footer.tagline}</p>
              {availability.isAvailable && (
                <Badge variant="success" dot pulse>
                  {availability.shortLabel}
                </Badge>
              )}
            </div>

            {/* Quick links */}
            <nav aria-label={footer.quickLinksTitle}>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                {footer.quickLinksTitle}
              </p>
              <ul className="grid grid-cols-2 gap-x-6 sm:gap-y-2.5">
                {navigation.links.map((link) => (
                  <li key={link.target ?? link.to}>
                    <a
                      href={link.to ?? (pathname === '/' ? `#${link.target}` : `/#${link.target}`)}
                      onClick={(e) => {
                        e.preventDefault();
                        if (link.to) navigate(link.to);
                        else goToSection(link.target);
                      }}
                      className="inline-flex min-h-11 min-w-11 items-center text-sm text-fg-secondary transition-colors hover:text-fg sm:min-h-0 sm:min-w-0"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social */}
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                {footer.socialTitle}
              </p>
              <SocialLinks links={personal.socials} />
            </div>
          </div>

          <div className="mt-12 flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm text-fg-secondary">
                {interpolate(footer.copyright, { year, name: personal.name })}
              </p>
              <p className="font-mono text-xs text-fg-muted">{footer.builtWith}</p>
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex min-h-11 items-center gap-2 self-start rounded-btn border border-border px-3 py-2 text-sm sm:min-h-0 text-fg-secondary transition-all duration-200 hover:border-accent/50 hover:text-fg sm:self-auto"
            >
              {footer.backToTop}
              <Icon
                name="arrow-up"
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </Container>
      </div>
    </footer>
  );
}
