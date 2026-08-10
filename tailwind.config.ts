import type { Config } from "tailwindcss";

// ---------------------------------------------------------------------------
// Everything visual (brand colors, fonts, radii, shadows) lives HERE.
// Want to re-theme the whole site? Change values in this one file only —
// components never hardcode a hex code, they only use these token names.
// ---------------------------------------------------------------------------

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        bg: "#F7F5F1",
        ink: {
          DEFAULT: "#242220",
          soft: "#6B665C",
        },
        primary: {
          DEFAULT: "#B4633B", // terracotta
          deep: "#95502F",
        },
        line: "#E7E2D8",
        whatsapp: {
          DEFAULT: "#25D366",
          deep: "#1EBE5A",
        },
        sale: "#C0392B",
        sage: "#7C8567",
        footer: {
          DEFAULT: "#242220",
          text: "#C7C2B6",
          muted: "#9A9587",
          subtle: "#8A857A",
          border: "#3A3730",
          icon: "#45423C",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        pill: "8px",
        drawer: "10px",
      },
      boxShadow: {
        card: "0 14px 30px rgba(36,34,32,0.09)",
        panel: "0 20px 40px rgba(36,34,32,0.10)",
        drawer: "0 0 40px rgba(0,0,0,0.18)",
        wa: "0 10px 26px rgba(37,211,102,0.4)",
      },
      maxWidth: {
        site: "1280px",
      },
      keyframes: {
        reveal: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        reveal: "reveal 0.55s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
