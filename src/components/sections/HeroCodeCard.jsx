import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { EASE_OUT_EXPO } from '@/utils/motion';
import { Icon } from '@/components/ui';

/* ---------- Tiny JSON → highlighted tokens ---------- */

const tokenClass = {
  key: 'text-accent-hover',
  string: 'text-fg',
  boolean: 'text-success',
  number: 'text-success',
  punct: 'text-fg-muted',
};

function valueTokens(value) {
  if (Array.isArray(value)) {
    const out = [{ type: 'punct', text: '[' }];
    value.forEach((item, i) => {
      out.push(...valueTokens(item));
      if (i < value.length - 1) out.push({ type: 'punct', text: ', ' });
    });
    out.push({ type: 'punct', text: ']' });
    return out;
  }
  if (typeof value === 'boolean') return [{ type: 'boolean', text: String(value) }];
  if (typeof value === 'number') return [{ type: 'number', text: String(value) }];
  return [{ type: 'string', text: JSON.stringify(String(value)) }];
}

/** Flat object → array of lines, each an array of tokens. */
function toLines(object) {
  const entries = Object.entries(object);
  return [
    [{ type: 'punct', text: '{' }],
    ...entries.map(([key, value], i) => [
      { type: 'indent', text: '  ' },
      { type: 'key', text: JSON.stringify(key) },
      { type: 'punct', text: ': ' },
      ...valueTokens(value),
      ...(i < entries.length - 1 ? [{ type: 'punct', text: ',' }] : []),
    ]),
    [{ type: 'punct', text: '}' }],
  ];
}

/* ---------- Floating tags around the card ---------- */

// Presentational positions only; tag content comes from data.
// Each sits on an edge over empty space (title bar, short lines, status bar).
const tagPositions = ['-top-4 right-12', '-right-6 top-[68%]', '-bottom-4 left-[38%]'];

export default function HeroCodeCard({ card, tags = [], statusLabel }) {
  const lines = toLines(card.content);

  return (
    <div className="relative">
      {/* Glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-[40px] bg-accent/15 blur-3xl"
      />

      {/* Gradient frame */}
      <div className="relative rounded-[14px] bg-gradient-to-b from-accent/50 via-border to-border/40 p-px shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
        <div className="overflow-hidden rounded-card bg-bg-surface/95 backdrop-blur">
          {/* Title bar */}
          <div className="flex items-center gap-3 border-b border-border bg-bg/60 px-4 py-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2E2E42]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2E2E42]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2E2E42]" />
            </div>
            <div className="flex items-center gap-2 rounded-md border border-border bg-bg-surface px-2.5 py-1 font-mono text-xs text-fg-secondary">
              <Icon name="file" size={12} className="text-accent-hover" />
              {card.filename}
            </div>
          </div>

          {/* Code */}
          <pre
            className="overflow-x-auto px-0 py-5 font-mono text-[13px] leading-[1.75]"
            aria-label={card.filename}
          >
            <code className="block">
              {lines.map((tokens, i) => (
                <motion.span
                  key={i}
                  className="flex"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.05, duration: 0.5, ease: EASE_OUT_EXPO }}
                >
                  <span
                    aria-hidden="true"
                    className="w-12 shrink-0 select-none pr-4 text-right text-fg-muted/50"
                  >
                    {i + 1}
                  </span>
                  <span className="whitespace-pre pr-6">
                    {tokens.map((t, j) => (
                      <span key={j} className={tokenClass[t.type]}>
                        {t.text}
                      </span>
                    ))}
                    {i === lines.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-caret bg-accent-hover"
                      />
                    )}
                  </span>
                </motion.span>
              ))}
            </code>
          </pre>

          {/* Status bar */}
          <div className="flex items-center justify-between border-t border-border bg-bg/60 px-4 py-2 font-mono text-[11px] text-fg-muted">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              {statusLabel}
            </span>
            <span className="flex gap-4">
              <span>{card.encoding}</span>
              <span>{card.language}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Floating tags */}
      {tags.map((tag, i) => (
        <motion.div
          key={tag.label}
          aria-hidden="true"
          className={cn('absolute z-10', tagPositions[i % tagPositions.length])}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + i * 0.12, duration: 0.5, ease: EASE_OUT_EXPO }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
            className="flex items-center gap-2 rounded-full border border-border bg-bg-raised/90 px-3 py-1.5 font-mono text-xs text-fg shadow-card backdrop-blur"
          >
            <Icon name={tag.icon} size={13} className="text-accent-hover" />
            {tag.label}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
