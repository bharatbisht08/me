import { lazy, Suspense, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { IntroContext } from '@/hooks/useIntro';
import SiteLayout from '@/components/layout/SiteLayout';
import NotFound from '@/components/layout/NotFound';
import Home from '@/pages/Home';

const Pricing = lazy(() => import('@/pages/Pricing'));
const LiveProjects = lazy(() => import('@/pages/LiveProjects'));

const PageFallback = <div className="min-h-screen" aria-hidden="true" />;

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
                <Suspense fallback={PageFallback}>
                  <Pricing />
                </Suspense>
              }
            />
            <Route
              path="projects"
              element={
                <Suspense fallback={PageFallback}>
                  <LiveProjects />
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
