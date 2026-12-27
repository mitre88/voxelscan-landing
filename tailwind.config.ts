import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        md: {
          bg: "var(--md-bg)",
          "surface-lowest": "var(--md-surface-lowest)",
          "surface-low": "var(--md-surface-low)",
          surface: "var(--md-surface)",
          "surface-high": "var(--md-surface-high)",
          "surface-highest": "var(--md-surface-highest)",
          "on-surface": "var(--md-on-surface)",
          "on-surface-variant": "var(--md-on-surface-variant)",
          outline: "var(--md-outline)",
          "outline-variant": "var(--md-outline-variant)",
          primary: "var(--md-primary)",
          "on-primary": "var(--md-on-primary)",
          "primary-brand": "var(--md-primary-brand)",
          "primary-container": "var(--md-primary-container)",
          "on-primary-container": "var(--md-on-primary-container)",
          secondary: "var(--md-secondary)",
          "on-secondary": "var(--md-on-secondary)",
          "secondary-container": "var(--md-secondary-container)",
          "on-secondary-container": "var(--md-on-secondary-container)",
          tertiary: "var(--md-tertiary)",
          "on-tertiary": "var(--md-on-tertiary)",
          "tertiary-container": "var(--md-tertiary-container)",
          "on-tertiary-container": "var(--md-on-tertiary-container)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
