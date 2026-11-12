import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#000000",
          deep: "#000000",
        },
        card: {
          DEFAULT: "#0c0c0f",
          surface: "#121216",
          elevated: "#18181e",
        },
        brand: {
          red: "#E32636",
          "red-hover": "#FF3B49",
          "red-light": "#FF5765",
          "red-dark": "#B81926",
          "red-glow": "rgba(227, 38, 54, 0.15)",
        },
        border: {
          subtle: "transparent",
          strong: "#1c1c20",
          accent: "rgba(227, 38, 54, 0.25)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#A1A1AA",
          muted: "#71717A",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        "red-glow": "0 0 25px -5px rgba(227, 38, 54, 0.3)",
        "red-glow-lg": "0 0 40px -5px rgba(227, 38, 54, 0.45)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
