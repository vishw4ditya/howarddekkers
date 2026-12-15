/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: {
        tablet: {
          raw: '(min-width: 768px) and (max-width: 1024px), (min-width: 1025px) and (hover: none), (min-width: 1025px) and (pointer: coarse)',
        },
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      colors: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-muted': 'rgb(var(--color-surface-muted) / <alpha-value>)',
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        'primary-dark': 'rgb(var(--color-primary-dark) / <alpha-value>)',
        'primary-deep': 'rgb(var(--color-primary-deep) / <alpha-value>)',
        'accent-glow': 'rgb(var(--color-accent) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        'ink-muted': 'rgb(var(--color-ink-muted) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
        'frame-bg': 'rgb(var(--color-frame-bg) / <alpha-value>)',
        bezel: 'rgb(var(--color-bezel) / <alpha-value>)',
        'bezel-border': 'rgb(var(--color-bezel-border) / <alpha-value>)',
        'dot-inactive': 'rgb(var(--color-dot-inactive) / <alpha-value>)',
        'on-primary': 'rgb(var(--color-on-primary) / <alpha-value>)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        panel: 'var(--radius-panel)',
        badge: 'var(--radius-badge)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        nav: 'var(--shadow-nav)',
        frame: 'var(--shadow-frame)',
      },
      zIndex: {
        header: '30',
        nav: '40',
        backdrop: '60',
        sheet: '70',
        toast: '80',
      },
    },
  },
  plugins: [],
};
