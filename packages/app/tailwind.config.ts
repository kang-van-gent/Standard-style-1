import type { Config } from 'tailwindcss'

export default {
  content: [],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5f0',
          100: '#f5ebe0',
          200: '#e6d5c3',
          300: '#d4b896',
          400: '#c49a6c',
          500: '#b8860b',
          600: '#a67c00',
          700: '#8b6914',
          800: '#725a1c',
          900: '#5c4a1f',
          950: '#332810',
        },
        dark: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      letterSpacing: {
        'luxury': '0.15em',
      },
    },
  },
  plugins: [],
} satisfies Config
