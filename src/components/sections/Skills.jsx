import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import portfolio from '@/data/portfolio';
import { cn } from '@/utils/cn';
import { hexToRgba } from '@/utils/color';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Container, Reveal, SectionHeading, Tabs, TechIcon, isBrandLogo } from '@/components/ui';

// Presentational: how many of the 3 level pips to fill.
const LEVEL_RANK = { expert: 3, advanced: 2, intermediate: 1 };

function brandVars(color) {
  // Monochrome logos (no brand colour) follow the theme's text colour.
  if (!color) {
    return {
      '--brand': 'rgb(var(--fg))',
      '--brand-ring': 'rgb(var(--fg) / 0.35)',
      '--brand-glow': 'rgb(var(--fg) / 0.16)',
      '--brand-soft': 'rgb(var(--fg) / 0.06)',
    };
  }
  return {
    '--brand': color,
    '--brand-ring': hexToRgba(color, 0.45),
    '--brand-glow': hexToRgba(color, 0.28),
    '--brand-soft': hexToRgba(color, 0.1),
  };
}

function SkillCard({ skill, levelLabel }) {
  const rank = LEVEL_RANK[skill.level] ?? 1;

  return (
    <div
      style={brandVars(skill.color)}
      className={cn(
        'group relative h-full overflow-hidden rounded-card border border-border bg-bg-surface p-4 sm:p-5',
        'transition-all duration-300 ease-out-expo',
        'hover:-translate-y-1 hover:border-[color:var(--brand-ring)] hover:shadow-[0_12px_40px_-12px_var(--brand-glow)]',
      )}
    >
      {/* Brand-coloured glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(180px circle at 0% 0%, var(--brand-soft), transparent 70%)',
        }}
      />

      <div className="relative flex h-full flex-col">
        <span className="mb-4 grid h-11 w-11 place-items-center rounded-btn border border-border bg-bg-raised transition-colors duration-300 group-hover:border-[color:var(--brand-ring)]">
          <TechIcon name={skill.icon} size={22} style={{ color: 'var(--brand)' }} />
        </span>
        <p className="text-sm font-medium leading-snug text-fg sm:text-[15px]">{skill.name}</p>
        <div className="mt-auto flex items-center gap-2 pt-3">
          <span className="flex gap-1" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  n <= rank ? 'bg-accent-hover' : 'bg-border-strong',
                )}
              />
            ))}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            {levelLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

function Marquee({ items, label }) {
  // Duplicate the list so translating by -50% loops seamlessly.
  const loop = [...items, ...items];

  return (
    <div className="mt-20">
      <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </p>
      <div className="group mask-x-fade relative overflow-hidden border-y border-border py-6">
        <ul
          className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]"
          style={{ '--marquee-duration': `${items.length * 3.2}s` }}
        >
          {loop.map((item, i) => (
            <li
              key={`${item.name}-${i}`}
              aria-hidden={i >= items.length ? 'true' : undefined}
              style={{ '--brand': item.color || 'rgb(var(--fg))' }}
              className="group/item flex shrink-0 items-center gap-3 px-7 text-fg-muted transition-colors duration-200 hover:text-fg"
            >
              <TechIcon
                name={item.icon}
                size={22}
                className="transition-colors duration-200 group-hover/item:text-[color:var(--brand)]"
              />
              <span className="whitespace-nowrap font-medium">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Skills() {
  const { skills, sections } = portfolio;
  const [activeId, setActiveId] = useState(skills.categories[0]?.id);
  const active = skills.categories.find((c) => c.id === activeId) ?? skills.categories[0];

  const tabs = skills.categories.map((c) => ({ id: c.id, label: c.label, count: c.items.length }));

  // Every brand logo across categories, de-duplicated, for the marquee.
  const marqueeItems = useMemo(() => {
    const seen = new Set();
    return skills.categories
      .flatMap((c) => c.items)
      .filter((s) => isBrandLogo(s.icon) && !seen.has(s.icon) && seen.add(s.icon));
  }, [skills.categories]);

  return (
    <section id="skills" className="section relative">
      <Container>
        <SectionHeading {...sections.skills} />

        <Reveal>
          <Tabs
            tabs={tabs}
            value={active.id}
            onChange={setActiveId}
            layoutId="skills-tab-pill"
            label={skills.tabsLabel}
            idPrefix="skills"
          />
        </Reveal>

        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${active.id}`}
          className="mt-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={active.id}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
            >
              {active.items.map((skill) => (
                <motion.li
                  key={skill.name}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT_EXPO } },
                  }}
                >
                  <SkillCard skill={skill} levelLabel={skills.levels[skill.level]} />
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        <Reveal>
          <Marquee items={marqueeItems} label={skills.marqueeLabel} />
        </Reveal>
      </Container>
    </section>
  );
}
