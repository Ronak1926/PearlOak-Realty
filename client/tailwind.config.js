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
          bg: "#ffffff",
          surface: "#f8f9fa",
          card: "#f9f9faff",
          border: "#e5e7eb",
          text: "#111827",
          subtle: "#6b7280",

          primary: "#111827",
          primaryHover: "#000000",
          mutedBtn: "#ffffff",
          mutedText: "#9ca3af",
          mutedHover: "#f3f4f6",
          success: "#16a34a",
          danger: "#dc2626",
          warning: "#f59e0b",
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

      borderRadius: {
        lg: "12px",
        xl: "16px",
      },

      borderRadius: {
        xl: "14px",
      }
    },
  },
  plugins: [],
};
