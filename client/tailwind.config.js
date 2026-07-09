/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        luxury: '#c19a6b',
        bronze: '#a0522d',
        ink: '#1f2937'
      }
    }
  },
  plugins: []
};
