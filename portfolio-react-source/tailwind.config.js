/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#080b16',
          900: '#0d1220',
          850: '#111830',
          800: '#161f3d',
          700: '#1e2a4f',
        },
        accent: {
          DEFAULT: '#2f6fed',
          light: '#5b9dff',
          dark: '#1e4fb8',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-dark': "linear-gradient(rgba(91,157,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(91,157,255,0.06) 1px, transparent 1px)",
        'grid-light': "linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: '38px 38px',
      },
    },
  },
  plugins: [],
}
