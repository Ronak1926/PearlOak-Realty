/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        lux: {
          bg: "#0b0b0c",
          surface: "#121213",
          card: "#171718",
          gold: "#c7a87b",
          goldMuted: "#a88e6a",
          text: "#e5e5e5",
          subtle: "#b0b0b0",
        },
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lux: "0 10px 30px -10px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar')({ nocompatible: true })
  ],
}
