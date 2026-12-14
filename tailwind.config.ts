import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#062C30", 2: "#0B3E44", 3: "#0F4C53" },
        brand: { DEFAULT: "#0D8A7D", bright: "#2DD4BF", light: "#E2F4F2" },
        accent: { DEFAULT: "#D94F14", dark: "#B8420F" },
        surface: "#F2F8F8",
        ink: "#10262A",
        muted: "#53686C",
      },
      fontFamily: { sans: ["'Manrope Variable'", "system-ui", "sans-serif"] },
      boxShadow: {
        card: "0 12px 32px -14px rgba(6,44,48,0.25)",
        glow: "0 12px 36px -10px rgba(217,79,20,0.55)",
      },
    },
  },
  plugins: [],
};
export default config;
