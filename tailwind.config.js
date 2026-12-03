/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        rust: {
          50: '#fdf5f1',
          100: '#f9e6dc',
          200: '#f3cdba',
          300: '#e9a87f',
          400: '#db7d4e',
          500: '#c75c2a',
          600: '#a8491f',
          700: '#84391b',
          800: '#622e19',
          900: '#4e2818',
        },
        forest: {
          50: '#f2f7f2',
          100: '#e0ebe0',
          200: '#c2d7c2',
          300: '#97b897',
          400: '#6b936b',
          500: '#4a764a',
          600: '#385c38',
          700: '#2d4a2d',
          800: '#243b24',
          900: '#1a2b1a',
        },
        stone: {
          bg: '#f8f5f0',
          card: '#efe9e0',
          dark: '#2b2620',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        88: '22rem',
      },
    },
  },
  plugins: [],
};
