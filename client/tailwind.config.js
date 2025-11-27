/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lux: {
          bg: "var(--lux-bg)",
          surface: "var(--lux-surface)",
          card: "var(--lux-card)",
          gold: "var(--lux-gold)",
          goldMuted: "var(--lux-gold-muted)",
          text: "var(--lux-text)",
          subtle: "var(--lux-subtle)",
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
  plugins: [],
}