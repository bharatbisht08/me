import { lazy, Suspense, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { IntroContext } from '@/hooks/useIntro';
import SiteLayout from '@/components/layout/SiteLayout';
import NotFound from '@/components/layout/NotFound';
import Home from '@/pages/Home';

const Pricing = lazy(() => import('@/pages/Pricing'));

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        <Routes>
          <Route element={<SiteLayout onIntroDone={() => setIntroDone(true)} />}>
            <Route index element={<Home />} />
            <Route
              path="pricing"
              element={
                <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
                  <Pricing />
                </Suspense>
              }
            />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </IntroContext.Provider>
    </MotionConfig>
  );
}
