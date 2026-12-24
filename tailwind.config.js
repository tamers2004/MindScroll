/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        raised: 'rgb(var(--c-raised) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        'accent-soft': 'rgb(var(--c-accent-soft) / <alpha-value>)',
        'accent-ink': 'rgb(var(--c-accent-ink) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        danger: 'rgb(var(--c-danger) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Frank Ruhl Libre"', 'Georgia', 'serif'],
        body: ['Heebo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--c-ink) / 0.04), 0 12px 32px -12px rgb(var(--c-ink) / 0.16)',
        lift: '0 20px 50px -18px rgb(var(--c-ink) / 0.28)',
        soft: '0 1px 2px rgb(var(--c-ink) / 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'card-in-next': {
          from: { opacity: '0', transform: 'translateX(38px) scale(0.985)' },
          to: { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        'card-in-prev': {
          from: { opacity: '0', transform: 'translateX(-38px) scale(0.985)' },
          to: { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'rise-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.18)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'card-in-next': 'card-in-next 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        'card-in-prev': 'card-in-prev 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-in': 'fade-in 180ms ease-out',
        'rise-in': 'rise-in 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        pop: 'pop 280ms ease-out',
      },
    },
  },
  plugins: [],
};
