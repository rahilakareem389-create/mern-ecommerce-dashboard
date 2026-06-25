/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          brown: '#6B4F3A',
          brownLight: '#8B6B4D',
          brownDark: '#4A3523',
          gold: '#D4A843',
          goldLight: '#F5D78A',
          goldDark: '#B8922A',
          silver: '#F0F0F0',
          silverDark: '#D1D1D1',
          warmWhite: '#FAFAFA',
          darkBg: '#1A1A1A',
          richBlack: '#0D0D0D',
        },
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #6B4F3A 0%, #D4A843 100%)',
        'gradient-hero': 'linear-gradient(135deg, #4A3523 0%, #6B4F3A 40%, #D4A843 100%)',
      },
    },
  },
  plugins: [],
};