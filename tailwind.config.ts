import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        "primary-light": "var(--primary-light)",
        background: "var(--background)",
        surface: "var(--surface)",
        border: "var(--border)",
        muted: "var(--muted)",
      },
      boxShadow: {
        blue: "0 16px 48px rgba(3, 75, 169, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
