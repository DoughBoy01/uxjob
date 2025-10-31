/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#ff00ff',
        'neon-blue': '#00ffff',
        'neon-green': '#39ff14',
        'retro-black': '#0a0a0a',
      },
      fontFamily: {
        'retro': ['"Press Start 2P"', 'cursive'],
        'body': ['VT323', 'monospace'],
      },
    },
  },
  plugins: [],
}