import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: false,
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0A0A0F', // main background
          surface: '#111118', // cards / surfaces
          raised: '#1A1A24', // raised / hover
        },
        border: {
          DEFAULT: '#26263A',
          strong: '#3A3A52', // brightened border for hover states
        },
        fg: {
          DEFAULT: '#F5F5F7', // primary text
          secondary: '#A1A1AA',
          // Spec value #71717A fails WCAG AA on our surfaces (3.6–4.1:1); this passes (4.7–5.4:1).
          muted: '#85858F',
        },
        accent: {
          DEFAULT: '#6366F1', // dots, borders, glows, focus rings
          hover: '#818CF8', // accent text & links
          // Solid fills behind white text: #6366F1 is 4.47:1 and #818CF8 2.98:1 — both below AA.
          solid: '#5558EE', // 5.2:1 with white
          'solid-hover': '#4B4EE4', // 5.9:1 with white
        },
        success: '#22C55E',
        danger: '#F87171',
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
        glow: '0 0 0 1px rgba(99,102,241,0.5), 0 8px 24px -6px rgba(99,102,241,0.55)',
        'glow-lg': '0 0 0 1px rgba(129,140,248,0.6), 0 12px 32px -8px rgba(99,102,241,0.7)',
        card: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.6)',
        'card-hover':
          '0 1px 0 0 rgba(255,255,255,0.05) inset, 0 20px 40px -16px rgba(0,0,0,0.8)',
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
