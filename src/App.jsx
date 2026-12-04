import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { IntroContext } from '@/hooks/useIntro';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Seo from '@/components/layout/Seo';
import IntroLoader from '@/components/layout/IntroLoader';
import ScrollProgress from '@/components/layout/ScrollProgress';
import FloatingActions from '@/components/layout/FloatingActions';
import ScrollToHash from '@/components/layout/ScrollToHash';
import NotFound from '@/components/layout/NotFound';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';

// Below-the-fold sections are code-split into their own chunks.
const Skills = lazy(() => import('@/components/sections/Skills'));
const Experience = lazy(() => import('@/components/sections/Experience'));
const Projects = lazy(() => import('@/components/sections/Projects'));
const Services = lazy(() => import('@/components/sections/Services'));
const Testimonials = lazy(() => import('@/components/sections/Testimonials'));
const Contact = lazy(() => import('@/components/sections/Contact'));

// One-page site: any other path is a 404 (hosts should rewrite unknown paths to index.html).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const path = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
const isHome = path === base;

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  if (!isHome) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFound />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        <Seo />
        <a href="#main" className="skip-link">
          {portfolio.ui.skipToContent}
        </a>
        <IntroLoader onDone={() => setIntroDone(true)} />
        <ScrollProgress />

        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
            <Hero />
            <About />
            <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
              <Skills />
              <Experience />
              <Projects />
              <Services />
              <Testimonials />
              <Contact />
              <ScrollToHash />
            </Suspense>
          </main>
          <Footer />
        </div>

        <FloatingActions />
      </IntroContext.Provider>
    </MotionConfig>
  );
}
