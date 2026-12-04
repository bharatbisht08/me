import { useEffect } from 'react';
import { motion } from 'framer-motion';

/*
 * "Light scatter" burst drawn at the theme toggle's position.
 *  - to light: golden rays shoot outward + a warm glow that expands and fades
 *  - to dark:  an indigo moonlight ripple + tiny stars twinkling outward
 * Transform/opacity animations only. Removed from the DOM after ~600ms.
 */

const EASE_OUT = [0.16, 1, 0.3, 1];
const LIFETIME_MS = 750;

const SUN = '251, 191, 36'; // #FBBF24
const MOON = '129, 140, 248'; // #818CF8

function SunBurst() {
  const rays = 12;
  return (
    <>
      <motion.span
        className="absolute -left-24 -top-24 h-48 w-48 rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(${SUN},0.55) 0%, rgba(${SUN},0.2) 35%, rgba(${SUN},0) 70%)`,
        }}
        initial={{ scale: 0.2, opacity: 1 }}
        animate={{ scale: 3.2, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      />
      {Array.from({ length: rays }, (_, i) => {
        const angle = (360 / rays) * i + (i % 2 ? 7 : 0);
        const length = i % 2 ? 80 : 130;
        return (
          <span key={i} className="absolute left-0 top-0" style={{ transform: `rotate(${angle}deg)` }}>
            <motion.span
              className="absolute left-0 top-[-1px] block h-[2px] origin-left rounded-full"
              style={{
                width: length,
                background: `linear-gradient(90deg, rgba(${SUN},1), rgba(${SUN},0))`,
              }}
              initial={{ x: 10, scaleX: 0, opacity: 0 }}
              animate={{ x: [10, 26, 120], scaleX: [0, 1, 0.35], opacity: [0, 1, 0] }}
              transition={{ duration: 0.6, times: [0, 0.35, 1], ease: 'easeOut', delay: (i % 3) * 0.025 }}
            />
          </span>
        );
      })}
    </>
  );
}

function MoonRipple() {
  const stars = 7;
  return (
    <>
      <motion.span
        className="absolute -left-16 -top-16 h-32 w-32 rounded-full"
        style={{ background: `radial-gradient(circle, rgba(${MOON},0.4), rgba(${MOON},0) 70%)` }}
        initial={{ scale: 0.3, opacity: 1 }}
        animate={{ scale: 3, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      />
      {[0, 0.12].map((delay, i) => (
        <motion.span
          key={delay}
          className="absolute -left-6 -top-6 h-12 w-12 rounded-full border"
          style={{
            borderColor: `rgba(165, 180, 252, ${0.75 - i * 0.25})`,
            boxShadow: `0 0 18px rgba(${MOON},0.45), inset 0 0 10px rgba(${MOON},0.3)`,
          }}
          initial={{ scale: 0.4, opacity: 1 }}
          animate={{ scale: 6 - i * 1.5, opacity: 0 }}
          transition={{ duration: 0.65, delay, ease: EASE_OUT }}
        />
      ))}
      {Array.from({ length: stars }, (_, i) => {
        const angle = ((360 / stars) * i + 20) * (Math.PI / 180);
        const distance = 55 + (i % 3) * 22;
        return (
          <motion.span
            key={i}
            className="absolute -left-[2px] -top-[2px] block h-1 w-1 rounded-full bg-indigo-100"
            style={{ boxShadow: '0 0 6px 1px rgba(199, 210, 254, 0.9)' }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              scale: [0, 1.5, 0.7, 1.3, 0],
              opacity: [0, 1, 0.5, 1, 0],
            }}
            transition={{ duration: 0.6, delay: i * 0.03, ease: 'easeOut' }}
          />
        );
      })}
    </>
  );
}

export default function ThemeBurst({ burst, onDone }) {
  useEffect(() => {
    if (!burst) return undefined;
    const t = setTimeout(onDone, LIFETIME_MS);
    return () => clearTimeout(t);
  }, [burst, onDone]);

  if (!burst) return null;

  return (
    <div
      key={burst.id}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
      // Own View Transition layer → rendered above the circular reveal, unclipped.
      style={{ viewTransitionName: 'theme-burst' }}
    >
      <div className="absolute" style={{ left: burst.x, top: burst.y }}>
        {burst.to === 'light' ? <SunBurst /> : <MoonRipple />}
      </div>
    </div>
  );
}
