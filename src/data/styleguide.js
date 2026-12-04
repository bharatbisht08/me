/**
 * Copy for the temporary design-system test page (App.jsx).
 * Not part of the portfolio content — delete together with the showcase
 * once real sections are in place.
 */
const styleguide = {
  intro: {
    label: 'Design System',
    title: 'UI kit preview',
    subtitle:
      'Every token and primitive the portfolio is built from. Hover the buttons and cards to check motion.',
  },
  blocks: {
    colors: { index: '00', label: 'Tokens', title: 'Color' },
    typography: { index: '00', label: 'Tokens', title: 'Typography' },
    buttons: { index: '00', label: 'Primitives', title: 'Buttons' },
    badges: { index: '00', label: 'Primitives', title: 'Badges' },
    cards: { index: '00', label: 'Primitives', title: 'Cards' },
    headings: { index: '00', label: 'Primitives', title: 'Section headings' },
    patterns: { index: '00', label: 'Utilities', title: 'Background patterns' },
  },
  colorGroups: [
    {
      name: 'Background',
      swatches: [
        { name: 'bg', value: '#0A0A0F' },
        { name: 'bg-surface', value: '#111118' },
        { name: 'bg-raised', value: '#1A1A24' },
        { name: 'border', value: '#26263A' },
      ],
    },
    {
      name: 'Text',
      swatches: [
        { name: 'fg', value: '#F5F5F7' },
        { name: 'fg-secondary', value: '#A1A1AA' },
        { name: 'fg-muted', value: '#71717A' },
      ],
    },
    {
      name: 'Accent',
      swatches: [
        { name: 'accent', value: '#6366F1' },
        { name: 'accent-hover', value: '#818CF8' },
        { name: 'success', value: '#22C55E' },
      ],
    },
  ],
  typography: [
    { token: 'font-heading · 5xl', className: 'font-heading text-5xl font-semibold tracking-tightest', sample: 'Space Grotesk' },
    { token: 'font-heading · 2xl', className: 'font-heading text-2xl font-semibold tracking-tight', sample: 'Building calm, fast software' },
    { token: 'font-sans · base', className: 'font-sans text-base text-fg-secondary', sample: 'Inter is used for body copy. It stays readable at small sizes and long line lengths.' },
    { token: 'font-mono · xs', className: 'font-mono text-xs uppercase tracking-[0.14em] text-accent-hover', sample: '// 01. code-style label' },
  ],
  buttons: {
    variants: [
      { variant: 'primary', label: 'Primary' },
      { variant: 'secondary', label: 'Secondary' },
      { variant: 'ghost', label: 'Ghost' },
    ],
    sizes: ['sm', 'md', 'lg'],
    withLeftIcon: 'Download CV',
    withRightIcon: 'View project',
    disabled: 'Disabled',
  },
  badges: {
    accent: 'New',
    neutral: 'Open source',
    outline: 'Remote',
  },
  cards: {
    staticTitle: 'Static card',
    staticBody: 'Cards without `interactive` stay still. Use them for content blocks like the about text.',
  },
  patterns: [
    { className: 'bg-dots', label: '.bg-dots' },
    { className: 'bg-grid', label: '.bg-grid' },
  ],
  patternHint: '+ .mask-radial-fade',
};

export default styleguide;
