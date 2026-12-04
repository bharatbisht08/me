import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import portfolio from '@/data/portfolio';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';

export default function App() {
  const { meta } = portfolio;

  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [meta.title, meta.description]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          {/* Remaining sections (About, Skills, Experience, Projects, Services, Contact) come next. */}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
