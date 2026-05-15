import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f7f4',
          100: '#dceee3',
          200: '#bddcc9',
          300: '#92c3a7',
          400: '#67a583',
          500: '#4a8a68',
          600: '#396e52',
          700: '#2f5843',
          800: '#274736',
          900: '#1B4332',
          950: '#0f2b21',
        },
        sage: {
          50: '#f3faf5',
          100: '#e3f5e8',
          200: '#c8e9d2',
          300: '#9cd7ae',
          400: '#6abf83',
          500: '#52B788',
          600: '#3c9a64',
          700: '#307a50',
          800: '#2a6142',
          900: '#234f37',
          950: '#0f2b1e',
        },
        cream: {
          50: '#ffffff',
          100: '#fdfcf7',
          200: '#F1F8E9',
          300: '#e8eddf',
          400: '#dce1d4',
          500: '#c5cabd',
          600: '#a8ada1',
          700: '#8a8f83',
          800: '#6d7166',
          900: '#55594e',
          950: '#3a3d34',
        },
        charcoal: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#c2c2c2',
          300: '#a3a3a3',
          400: '#858585',
          500: '#666666',
          600: '#4d4d4d',
          700: '#333333',
          800: '#1a1a1a',
          900: '#0D1B1E',
          950: '#0a1416',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Noto Sans Bengali', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(82, 183, 136, 0.3)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}

export default config
