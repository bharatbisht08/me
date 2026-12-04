import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { cn } from '@/utils/cn';
import { EASE_OUT_EXPO } from '@/utils/motion';
import useGoToSection from '@/hooks/useGoToSection';
import useScrolled from '@/hooks/useScrolled';
import useActiveSection from '@/hooks/useActiveSection';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';
import { Badge, Button, Container, Icon, SocialLinks, ThemeToggle } from '@/components/ui';
import Logo from './Logo';

export default function Navbar() {
  const { navigation, personal, availability } = portfolio;
  const { links, cta } = navigation;

  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(20);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const goToSection = useGoToSection();
  // Links are either home-page sections ({ target }) or separate pages ({ to }).
  const activeSection = useActiveSection(pathname === '/' ? links.filter((l) => l.target).map((l) => l.target) : []);
  useLockBodyScroll(open);

  const linkKey = (link) => link.target ?? link.to;
  const isActive = (link) => (link.to ? pathname === link.to : activeSection === link.target);
  const hrefFor = (link) => link.to ?? (pathname === '/' ? `#${link.target}` : `/#${link.target}`);
  const currentAttr = (link) => (isActive(link) ? (link.to ? 'page' : 'location') : undefined);

  // Close the mobile menu on Escape or when resizing up to desktop.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const go = (event, link) => {
    event.preventDefault();
    const run = () => (link.to ? navigate(link.to) : goToSection(link.target));
    if (!open) {
      run();
      return;
    }
    // Close the menu first; act once the body scroll-lock has been released.
    setOpen(false);
    requestAnimationFrame(() => requestAnimationFrame(run));
  };

  const glass = scrolled || open;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          glass
            ? 'border-border/80 bg-bg/70 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent',
        )}
      >
        <Container
          as="nav"
          aria-label={navigation.ariaLabel}
          className="grid h-16 grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]"
        >
          <Logo className="justify-self-start" onClick={() => setOpen(false)} />

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const active = isActive(link);
              return (
                <li key={linkKey(link)}>
                  <a
                    href={hrefFor(link)}
                    onClick={(e) => go(e, link)}
                    aria-current={currentAttr(link)}
                    className={cn(
                      'relative block rounded-btn px-3 py-2 text-sm transition-colors duration-200',
                      active ? 'text-fg' : 'text-fg-secondary hover:text-fg',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-btn border border-border bg-bg-raised"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="flex items-center justify-self-end gap-2">
            {/* Hidden on the narrowest phones (no room) — available in the menu there. */}
            <ThemeToggle className="hidden sm:grid" />
            <Button
              size="sm"
              scrollTo={cta.target}
              onClick={() => setOpen(false)}
              className="px-3.5"
            >
              {cta.label}
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? navigation.closeMenuLabel : navigation.openMenuLabel}
              className="touch-target grid h-9 w-9 place-items-center rounded-btn border border-border text-fg-secondary transition-colors hover:bg-bg-raised hover:text-fg active:bg-bg-surface lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'close' : 'menu'}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                  className="grid place-items-center"
                >
                  <Icon name={open ? 'close' : 'menu'} size={16} />
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Container>
      </header>

      {/*
        Mobile / tablet full-screen menu. Rendered outside <header> on purpose:
        backdrop-filter on the header would otherwise trap this fixed element.
      */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={navigation.menuLabel}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex min-h-full flex-col py-8">
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
                className="flex flex-col"
              >
                {links.map((link, i) => {
                  const active = isActive(link);
                  return (
                    <motion.li
                      key={linkKey(link)}
                      variants={{
                        hidden: { opacity: 0, y: 12 },
                        visible: { opacity: 1, y: 0, transition: { ease: EASE_OUT_EXPO, duration: 0.5 } },
                      }}
                      className="border-b border-border"
                    >
                      <a
                        href={hrefFor(link)}
                        onClick={(e) => go(e, link)}
                        aria-current={currentAttr(link)}
                        className={cn(
                          'group flex items-baseline justify-between py-3.5 font-heading text-3xl font-medium tracking-tight transition-colors sm:text-4xl',
                          active ? 'text-fg' : 'text-fg-secondary hover:text-fg',
                        )}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-accent-fg">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          {link.label}
                        </span>
                        <Icon
                          name="arrow-up-right"
                          size={20}
                          className="text-fg-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.3 } }}
                className="mt-auto flex flex-col gap-6 pt-10"
              >
                {availability.isAvailable && (
                  <Badge variant="success" size="md" dot pulse className="self-start">
                    {availability.label}
                  </Badge>
                )}
                <Button
                  size="lg"
                  scrollTo={cta.target}
                  rightIcon="arrow-right"
                  onClick={() => setOpen(false)}
                  className="w-full"
                >
                  {cta.label}
                </Button>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                    {navigation.menuSocialLabel}
                  </span>
                  <SocialLinks links={personal.socials} />
                </div>
                <div className="flex items-center justify-between border-t border-border pt-5">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                    {portfolio.ui.theme.menuLabel}
                  </span>
                  <ThemeToggle />
                </div>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
