import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import portfolio from '@/data/portfolio';
import Navbar from './Navbar';
import Footer from './Footer';
import IntroLoader from './IntroLoader';
import ScrollProgress from './ScrollProgress';
import FloatingActions from './FloatingActions';

/** Opens every new page at the top (hash links are handled by the page itself). */
function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Shared chrome for every page: navbar, footer and global UI. */
export default function SiteLayout({ onIntroDone }) {
  return (
    <>
      <a href="#main" className="skip-link">
        {portfolio.ui.skipToContent}
      </a>
      <IntroLoader onDone={onIntroDone} />
      <ScrollProgress />
      <ScrollToTopOnNavigate />

      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
          <Outlet />
        </main>
        <Footer />
      </div>

      <FloatingActions />
    </>
  );
}
