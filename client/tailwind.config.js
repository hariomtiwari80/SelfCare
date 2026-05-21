/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        forest: {
          50:  '#f2f7f0',
          100: '#e0edd9',
          200: '#c2dab6',
          300: '#96c280',
          400: '#6aa64d',
          500: '#4d8a32',
          600: '#3a6e25',
          700: '#2d5a27',  // primary brand
          800: '#254a20',
          900: '#1a3317',
        },
        earth: {
          50:  '#faf7f2',
          100: '#f2ebe0',
          200: '#e4d4bc',
          300: '#d0b48e',
          400: '#bc9060',
          500: '#a87040',
          600: '#8c5a30',
          700: '#6e4425',
          800: '#52321c',
          900: '#382213',
        },
        sage: {
          50:  '#f4f7f3',
          100: '#e5ede3',
          200: '#cddac9',
          300: '#a9c0a3',
          400: '#7fa077',
          500: '#5e8357',
          600: '#496844',
          700: '#3a5337',
          800: '#2e422c',
          900: '#263724',
        },
        cream: '#faf8f4',
        mist:  '#f0ede8',
      },
    },
  },
  plugins: [],
}