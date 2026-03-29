import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#050505",
        ink: "#f5f7fb",
        accent: "#8cffb7",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(140,255,183,0.12), transparent 36%), linear-gradient(135deg, rgba(255,255,255,0.03), transparent 45%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(140,255,183,0.18)",
      },
      fontFamily: {
        sans: ["Segoe UI", "Helvetica Neue", "Arial", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseLine: "pulseLine 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
