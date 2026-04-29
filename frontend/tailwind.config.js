/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eco-green': '#2ecc71',
        'eco-dark': '#27ae60',
        'eco-light': '#a8e6cf',
        'eco-bg': '#f4fbf7'
      }
    },
  },
  plugins: [],
}
