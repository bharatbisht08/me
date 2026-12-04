import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { fadeUp, stagger } from '@/utils/motion';
import { Button, Container } from '@/components/ui';
import Seo from './Seo';

/** Shown for any path other than the home page. */
export default function NotFound() {
  const { notFound, meta } = portfolio;

  return (
    <>
      <Seo overrides={{ title: notFound.metaTitle, noindex: true }} />
      <header className="absolute inset-x-0 top-0 z-10">
        <Container className="flex h-16 items-center">
          <Link
            to="/"
            className="inline-flex items-baseline rounded-btn font-heading text-lg font-semibold tracking-tight text-fg"
          >
            {meta.logoText}
            <span aria-hidden="true" className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          </Link>
        </Container>
      </header>

      <main id="main" className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid mask-radial-fade absolute inset-0 opacity-70" />
          <div className="absolute left-1/2 top-1/3 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[120px] dark:bg-accent/20" />
        </div>

        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger(0.08)}
            className="mx-auto flex max-w-xl flex-col items-center text-center"
          >
            <motion.p
              variants={fadeUp}
              className="font-heading text-[7rem] font-semibold leading-none tracking-tightest text-fg/90 sm:text-[9rem]"
            >
              {notFound.code}
            </motion.p>
            <motion.h1 variants={fadeUp} className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              {notFound.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-fg-secondary sm:text-lg">
              {notFound.description}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-10">
              <Button to={notFound.cta.href} size="lg" leftIcon={notFound.cta.icon}>
                {notFound.cta.label}
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </main>
    </>
  );
}
