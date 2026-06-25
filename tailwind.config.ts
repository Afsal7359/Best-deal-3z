import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // `ink` is the brand color — driven by a CSS variable so the admin
        // panel can re-theme the whole site. Falls back to near-black.
        ink: "var(--brand, #0a0a0a)",
        paper: "#ffffff",
        chrome: "#3a322f", // the dark browser-chrome brown tone in the brand
        muted: "#6b7280",
        sale: "#0a0a0a",
        soft: "#f4f4f5", // product card background
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
