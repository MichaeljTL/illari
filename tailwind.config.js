/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '1rem',
    },
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        clay: 'var(--clay)',
        gold: 'var(--gold)',
        'gold-light': 'var(--gold-light)',
        'cream-dark': 'var(--cream-dark)',
        forest: 'var(--forest)',
        'forest-light': 'var(--forest-light)',
        'terracotta-light': 'var(--terracotta-light)',
        'warm-brown': 'var(--warm-brown)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'calc(var(--radius) - 4px)',
        md: 'var(--radius)',
        lg: 'calc(var(--radius) + 4px)',
        xl: 'calc(var(--radius) + 8px)',
        '2xl': 'calc(var(--radius) + 16px)',
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 12px rgba(44, 24, 16, 0.08)',
        'card-hover': '0 12px 32px rgba(193, 68, 14, 0.12)',
        'btn': '0 4px 16px rgba(193, 68, 14, 0.25)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};