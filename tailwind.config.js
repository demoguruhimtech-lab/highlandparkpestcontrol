/** @type {import('tailwind.config.js')} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#17283D',
          50: '#EEF2F7',
          100: '#D6DEE9',
          200: '#A9B8CC',
          300: '#7B91AE',
          400: '#4E6481',
          500: '#2C4460',
          600: '#1F3049',
          700: '#17283D',
          800: '#111E30',
          900: '#0B141F',
        },
        brand: {
          DEFAULT: '#287A52',
          50: '#EDF7F1',
          100: '#D4EBDF',
          200: '#A9D6BF',
          300: '#6FB898',
          400: '#3D966E',
          500: '#287A52',
          600: '#206545',
          700: '#1A5238',
          800: '#174B36',
          900: '#0F3123',
        },
        gold: {
          DEFAULT: '#D9A441',
          50: '#FDF7EA',
          100: '#FAECCB',
          200: '#F3D68E',
          300: '#E8C263',
          400: '#D9A441',
          500: '#C08D2E',
          600: '#9A6F22',
          700: '#74531A',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
};
