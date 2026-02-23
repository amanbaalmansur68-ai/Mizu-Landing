/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mizu-pink': '#FF2D55',
        'mizu-black': '#000000',
      },
      fontFamily: {
        'inter': ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
