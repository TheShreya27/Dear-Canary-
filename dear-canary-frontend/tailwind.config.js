/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      colors: {
        canary: {
          pink: '#f9a8d4',
          fuchsia: '#e879f9',
          violet: '#c4b5fd',
          green: '#86efac',
          bg: '#fdf2f8',
          text: '#1e1b4b',
        },
      },
    },
  },
  plugins: [],
}
