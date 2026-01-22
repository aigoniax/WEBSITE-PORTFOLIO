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
          background: '#F4F8FB',
          primary: '#5F8FB4',
          secondary: '#A9C3D9',
          text: '#1F2A37',
          accent: '#7FB7BE',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}