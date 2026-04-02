import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a1022",
        panel: "#111a33",
        accent: "#00d4aa",
        soft: "#9fb1d3",
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        glow: "0 15px 45px rgba(0, 212, 170, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
