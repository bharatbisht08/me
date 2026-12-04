import { lazy, Suspense } from 'react';
import Seo from '@/components/layout/Seo';
import ScrollToHash from '@/components/layout/ScrollToHash';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';

// Below-the-fold sections are code-split into their own chunks.
const Skills = lazy(() => import('@/components/sections/Skills'));
const Experience = lazy(() => import('@/components/sections/Experience'));
const Projects = lazy(() => import('@/components/sections/Projects'));
const Services = lazy(() => import('@/components/sections/Services'));
const Testimonials = lazy(() => import('@/components/sections/Testimonials'));
const Contact = lazy(() => import('@/components/sections/Contact'));

export default function Home() {
  return (
    <>
      <Seo />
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
    </>
  );
}
