import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Cycles through `words`, typing and deleting each one.
 * With reduced motion it returns the first word without animating.
 */
export default function useTypewriter(
  words = [],
  { typeSpeed = 70, deleteSpeed = 40, pause = 1800, startDelay = 600, enabled = true } = {},
) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState('waiting'); // waiting | typing | holding | deleting

  const word = words[index % Math.max(words.length, 1)] ?? '';

  useEffect(() => {
    if (reduceMotion || !enabled || !words.length) return undefined;

    let timeout;
    if (phase === 'waiting') {
      timeout = setTimeout(() => setPhase('typing'), startDelay);
    } else if (phase === 'typing') {
      if (text === word) {
        // A single word has nothing to cycle to, so keep it on screen.
        if (words.length > 1) timeout = setTimeout(() => setPhase('deleting'), pause);
      } else {
        timeout = setTimeout(() => setText(word.slice(0, text.length + 1)), typeSpeed);
      }
    } else if (phase === 'deleting') {
      if (text === '') {
        setIndex((i) => (i + 1) % words.length);
        setPhase('typing');
      } else {
        timeout = setTimeout(() => setText(text.slice(0, -1)), deleteSpeed);
      }
    }
    return () => clearTimeout(timeout);
  }, [reduceMotion, enabled, words, word, text, phase, typeSpeed, deleteSpeed, pause, startDelay]);

  return reduceMotion ? words[0] ?? '' : text;
}
