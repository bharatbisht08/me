import { createContext, useContext } from 'react';

/**
 * `true` once the intro loading screen has finished, so above-the-fold
 * animations (hero) start when the visitor can actually see them.
 */
export const IntroContext = createContext(true);

export default function useIntro() {
  return useContext(IntroContext);
}
