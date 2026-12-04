import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToSection } from '@/utils/scroll';

/**
 * Returns goTo(id): smooth-scrolls to a home-page section when it's on the
 * current page, otherwise navigates to "/#id" (the home page scrolls there
 * once it has rendered).
 */
export default function useGoToSection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (id) => {
      if (scrollToSection(id)) return;
      if (pathname !== '/' || id) navigate({ pathname: '/', hash: `#${id}` });
    },
    [navigate, pathname],
  );
}
