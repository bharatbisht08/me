import { useEffect, useState } from 'react';

/** Live countdown to `target` (Date). Returns null once it has passed. */
export default function useCountdown(target, intervalMs = 1000) {
  const calc = () => {
    if (!target) return null;
    const ms = target.getTime() - Date.now();
    if (ms <= 0) return null;
    const minutes = Math.floor(ms / 60000);
    return {
      days: Math.floor(minutes / 1440),
      hours: Math.floor((minutes % 1440) / 60),
      minutes: minutes % 60,
    };
  };
  const [left, setLeft] = useState(calc);

  useEffect(() => {
    if (!target) return undefined;
    const id = setInterval(() => setLeft(calc()), intervalMs);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target?.getTime(), intervalMs]);

  return left;
}
