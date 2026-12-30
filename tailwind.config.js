/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mocha: {
          DEFAULT: '#765747',
          deep: '#46352D',
          dark: '#2D211C',
          light: '#8E6D5B',
          muted: '#9D8578',
        },
        platinum: {
          DEFAULT: '#C5C9CE',
          light: '#DDE0E4',
          dark: '#989FA7',
        },
        lavender: {
          DEFAULT: '#E9E5F0',
          soft: '#F3F0F7',
        },
        warm: {
          DEFAULT: '#F8F7F4',
          alt: '#F0EDE7',
          paper: '#E8E4DB',
        },
        graphite: {
          DEFAULT: '#343438',
          light: '#4E4E55',
          muted: '#6C6C75',
        },
        softgrey: '#E7E7E7',
      },
      fontFamily: {
        sans: ['"Manrope"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Upgraded fluid typography scale per redesign specification
        'hero-xl': ['clamp(3.15rem, 6.8vw, 6.85rem)', { lineHeight: '0.94', letterSpacing: '-0.03em' }],
        'page-xl': ['clamp(2.65rem, 5.2vw, 5.4rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        'section-lg': ['clamp(2.1rem, 3.8vw, 4rem)', { lineHeight: '1.04', letterSpacing: '-0.022em' }],
        'product-md': ['clamp(1.75rem, 2.7vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.018em' }],
        'card-title': ['clamp(1.35rem, 1.8vw, 2rem)', { lineHeight: '1.16', letterSpacing: '-0.014em' }],
        'body-lg': ['clamp(1.0625rem, 1.15vw, 1.25rem)', { lineHeight: '1.72' }],
        'body-base': ['clamp(1rem, 1.02vw, 1.125rem)', { lineHeight: '1.7' }],
        'label-ui': ['clamp(0.8125rem, 0.88vw, 0.9375rem)', { lineHeight: '1.35', letterSpacing: '0.12em' }],
      },
      maxWidth: {
        editorial: '1520px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
