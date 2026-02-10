/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: {
          bg: "var(--pearl-bg)",
          surface: "var(--pearl-surface)",
          card: "var(--pearl-card)",
          border: "var(--pearl-border)",
          text: "var(--pearl-text)",
          subtle: "var(--pearl-subtle)",
          primary: "var(--pearl-primary)",
          primaryHover: "var(--pearl-primary-hover)",

          activeText: "var(--pearl-activeText)",
          activeBg: "var(--pearl-activeBg)",


          mutedBtn: "var(--pearl-muted-btn)",
          mutedText: "var(--pearl-muted-text)",
          mutedHover: "var(--pearl-muted-hover)",
          success: "var(--pearl-success)",
          danger: "var(--pearl-danger)",
          warning: "var(--pearl-warning)",
        },
      },

      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        display: ["Inter", "ui-sans-serif", "system-ui"],
      },

      boxShadow: {
        pearl: "0 4px 16px rgba(0,0,0,0.05)",
        card: "0 2px 8px rgba(0,0,0,0.04)"
      },

      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s ease-in-out infinite",
      },

      borderRadius: {
        lg: "12px",
        xl: "14px",
      },
    },
  },
  plugins: [],
};
