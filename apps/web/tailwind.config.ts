import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070b1c',
        panel: '#182347',
        electric: '#aa123b',
        pink: { DEFAULT: '#d52a50', 50: '#f5f7ff', 100: '#e0e7ff' },
        violet: '#263d80',
        purple: '#101a3c',
        orange: '#b3c9ff',
        coral: '#ef7898',
        softpink: '#c5d5ff',
        cyan: '#9ebfff',
        gold: '#f4d76f',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Outfit', 'Inter', 'ui-sans-serif'],
      },
      boxShadow: { glow: '0 24px 80px rgba(12, 19, 51, .38)' },
      animation: { float: 'float 7s ease-in-out infinite', pulseSoft: 'pulseSoft 2.5s ease-in-out infinite' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        pulseSoft: { '0%,100%': { opacity: '.55' }, '50%': { opacity: '1' } },
      },
    },
  },
  plugins: [],
} satisfies Config;

