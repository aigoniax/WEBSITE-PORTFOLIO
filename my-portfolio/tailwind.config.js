/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          background: '#FFFFFF',
          primary: '#722F37',
          secondary: '#C9A96E',
          text: '#1C1414',
          accent: '#9B3A44',
          gold: '#A8803F',
        }
      },
      fontFamily: {
        sans: ['Jost', 'Segoe UI', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
