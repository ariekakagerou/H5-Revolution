/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        outfit: ['Outfit', 'system-ui', 'sans-serif'],
        idol: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        inter: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        idol: {
          gold: '#F59E0B',
          amber: '#FACC15',
          crimson: '#E11D48',
          ivory: '#FAF8F3',
          sand: '#F3EFE6',
          obsidian: '#0B0B10',
          surface: '#14141C',
        }
      },
      boxShadow: {
        'idol-gold': '0 10px 30px -10px rgba(245, 158, 11, 0.35)',
        'idol-crimson': '0 10px 30px -10px rgba(225, 29, 72, 0.3)',
        'card-editorial': '0 8px 28px -8px rgba(17, 17, 21, 0.08)',
      },
      keyframes: {
        'marquee-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        'shimmer-sweep': {
          from: { transform: 'skewX(-15deg) translateX(-120%)' },
          to: { transform: 'skewX(-15deg) translateX(220%)' },
        },
      },
      animation: {
        'marquee': 'marquee-scroll 28s linear infinite',
        'fade-in': 'fade-in 0.3s ease-out forwards',
        'fade-up': 'fade-up 0.5s ease-out forwards',
        'spin-slow': 'spin 12s linear infinite',
        'bounce-subtle': 'bounce-subtle 2.2s ease-in-out infinite',
        'shimmer-sweep': 'shimmer-sweep 0.65s ease-out forwards',
      }
    },
  },
  plugins: [],
};
