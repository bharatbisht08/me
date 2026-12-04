import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { cn } from '@/utils/cn';
import { scrollToSection, scrollToTop } from '@/utils/scroll';
import useScrolled from '@/hooks/useScrolled';
import useActiveSection from '@/hooks/useActiveSection';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';
import { Badge, Button, Container, Icon } from '@/components/ui';

export default function Navbar() {
  const { meta, navigation, personal, availability } = portfolio;
  const { links, cta } = navigation;

  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useActiveSection(links.map((link) => link.target));
  useLockBodyScroll(open);

  // Close the mobile menu on Escape or when resizing up to desktop.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const handleNav = (event, target) => {
    event.preventDefault();
    setOpen(false);
    scrollToSection(target);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        scrolled || open
          ? 'border-border/80 bg-bg/75 backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent bg-transparent',
      )}
    >
      <Container as="nav" className="flex h-16 items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            scrollToTop();
          }}
          aria-label={navigation.homeLabel}
          className="group flex items-center gap-2.5 rounded-btn"
        >
          <span className="grid h-8 w-8 place-items-center rounded-btn border border-border bg-bg-surface font-heading text-sm font-semibold text-fg transition-colors group-hover:border-accent/50">
            {personal.initials}
          </span>
          <span className="hidden font-mono text-sm text-fg-secondary transition-colors group-hover:text-fg sm:inline">
            {meta.logoText}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.target}>
              <a
                href={`#${link.target}`}
                onClick={(e) => handleNav(e, link.target)}
                aria-current={active === link.target ? 'true' : undefined}
                className={cn(
                  'relative rounded-btn px-3 py-2 text-sm transition-colors',
                  active === link.target ? 'text-fg' : 'text-fg-secondary hover:text-fg',
                )}
              >
                {active === link.target && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-btn bg-bg-raised"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Button
            href={personal.resumeUrl}
            external
            variant="secondary"
            size="sm"
            leftIcon={cta.icon}
            className="hidden md:inline-flex"
          >
            {cta.label}
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? navigation.closeMenuLabel : navigation.openMenuLabel}
            className="grid h-9 w-9 place-items-center rounded-btn border border-border text-fg-secondary transition-colors hover:bg-bg-raised hover:text-fg md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((link, i) => (
                <motion.a
                  key={link.target}
                  href={`#${link.target}`}
                  onClick={(e) => handleNav(e, link.target)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i }}
                  className={cn(
                    'flex items-center justify-between rounded-btn px-3 py-3 text-base transition-colors',
                    active === link.target
                      ? 'bg-bg-raised text-fg'
                      : 'text-fg-secondary hover:bg-bg-raised hover:text-fg',
                  )}
                >
                  {link.label}
                  <span className="font-mono text-xs text-fg-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </motion.a>
              ))}
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-4">
                {availability.isAvailable && (
                  <Badge variant="success" dot pulse>
                    {availability.label}
                  </Badge>
                )}
                <Button
                  href={personal.resumeUrl}
                  external
                  variant="secondary"
                  size="sm"
                  leftIcon={cta.icon}
                >
                  {cta.label}
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
