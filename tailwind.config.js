import defaultTheme from 'tailwindcss/defaultTheme';

/** `rgb(var(--token) / <alpha-value>)` so opacity modifiers keep working. */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: false,
    extend: {
      // Every colour is a CSS variable (RGB channels) defined in src/index.css:
      // light values on :root, dark values on .dark — so all utilities, including
      // opacity modifiers like bg-bg/70, work in both themes.
      colors: {
        bg: {
          DEFAULT: v('bg'), // page background
          surface: v('surface'), // cards
          raised: v('raised'), // raised / hover
        },
        border: {
          DEFAULT: v('border'),
          strong: v('border-strong'),
        },
        fg: {
          DEFAULT: v('fg'),
          secondary: v('fg-secondary'),
          muted: v('fg-muted'),
        },
        accent: {
          DEFAULT: v('accent'), // dots, borders, glows, focus rings
          hover: v('accent-hover'), // graphic accents (bars, gradients)
          fg: v('accent-fg'), // accent-coloured TEXT (AA on every surface)
          solid: v('accent-solid'), // fills behind white text
          'solid-hover': v('accent-solid-hover'),
        },
        success: v('success'),
        danger: v('danger'),
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        heading: ['"Space Grotesk"', 'Inter', ...defaultTheme.fontFamily.sans],
        mono: ['"JetBrains Mono"', ...defaultTheme.fontFamily.mono],
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        glow: 'var(--shadow-glow)',
        'glow-lg': 'var(--shadow-glow-lg)',
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        elevated: 'var(--shadow-elevated)',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(1.8)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        caret: {
          '0%, 45%': { opacity: '1' },
          '50%, 95%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        caret: 'caret 1.1s step-end infinite',
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
      },
    },
  },
  plugins: [],
};
