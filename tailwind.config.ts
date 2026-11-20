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
        brand: {
          primary: "var(--brand-primary)",
          "primary-hover": "var(--brand-primary-hover)",
          "primary-light": "var(--brand-primary-light)",
          "primary-subtle": "var(--brand-primary-subtle)",
          accent: "var(--brand-accent)",
          "accent-hover": "var(--brand-accent-hover)",
          "accent-light": "var(--brand-accent-light)",
          "accent-text": "var(--brand-accent-text)",
        },
        action: {
          call: "var(--action-call)",
          "call-hover": "var(--action-call-hover)",
          whatsapp: "var(--action-whatsapp)",
          "whatsapp-hover": "var(--action-whatsapp-hover)",
        },
        surface: {
          page: "var(--bg-page)",
          alt: "var(--bg-section-alt)",
          dark: "var(--bg-dark)",
          "dark-card": "var(--bg-dark-card)",
          card: "var(--bg-card)",
        },
        borderUi: {
          subtle: "var(--border-subtle)",
          focus: "var(--border-focus)",
        },
        textUi: {
          main: "var(--text-main)",
          body: "var(--text-body)",
          muted: "var(--text-muted)",
          inverted: "var(--text-inverted)",
          accent: "var(--text-accent)",
        },
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "system-ui", "sans-serif"],
        heading: ["var(--font-cairo)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
