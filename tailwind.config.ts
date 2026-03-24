import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dice: {
          black: "var(--dice-black)",
          deep: "var(--dice-deep)",
          primary: "var(--dice-primary)",
          secondary: "var(--dice-secondary)",
          accent: "var(--dice-accent)",
          gold: "var(--dice-gold)",
          surface: "var(--dice-surface)",
          border: "var(--dice-border)",
          text: "var(--dice-text)",
          muted: "var(--dice-muted)",
          bg: "var(--dice-bg)",
        },
        section: {
          light: "var(--section-light)",
          warm: "var(--section-warm)",
          slate: "var(--section-slate)",
          white: "var(--section-white)",
          dark: "var(--section-dark)",
          "dark-elevated": "var(--section-dark-elevated)",
        },
      },
      fontFamily: {
        display: ["var(--font-clash)", "system-ui", "sans-serif"],
        sans: ["var(--font-satoshi)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-hero": "var(--gradient-hero)",
        "gradient-card": "var(--gradient-card)",
        "grid-overlay": "linear-gradient(var(--dice-grid) 1px, transparent 1px)",
        "vibrant-hero": "var(--vibrant-hero)",
      },
      backgroundColor: {
        "vibrant-dark": "var(--vibrant-dark)",
        "vibrant-dark-card": "var(--vibrant-dark-card)",
        "vibrant-accent-soft": "var(--vibrant-accent-soft)",
      },
      boxShadow: {
        "glow-primary": "0 0 40px rgba(255, 92, 0, 0.25)",
        "glow-lg": "0 20px 60px rgba(10, 10, 15, 0.15)",
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
