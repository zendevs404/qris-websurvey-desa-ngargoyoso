import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        qris: {
          blue: {
            DEFAULT: "#0B5FFF",
            50: "#EAF1FF",
            100: "#D3E2FF",
            300: "#8FB4FF",
            500: "#0B5FFF",
            600: "#0A4FD1",
            700: "#083E9F",
            900: "#062868",
          },
          green: {
            DEFAULT: "#00B368",
            50: "#E5FBF1",
            300: "#6DE0AE",
            500: "#00B368",
            700: "#00814B",
          },
          yellow: {
            DEFAULT: "#FFC629",
            50: "#FFF7E0",
            300: "#FFE08A",
            500: "#FFC629",
            700: "#D69E00",
          },
          purple: {
            DEFAULT: "#7B3FE4",
            50: "#F1E9FE",
            300: "#C4A6F7",
            500: "#7B3FE4",
            700: "#5A26B0",
          },
          ink: "#0B1220",
          paper: "#F7F9FC",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      backgroundImage: {
        "qris-gradient":
          "linear-gradient(135deg, #0B5FFF 0%, #7B3FE4 50%, #00B368 100%)",
        "qris-gradient-soft":
          "linear-gradient(135deg, #EAF1FF 0%, #F1E9FE 50%, #E5FBF1 100%)",
        "qris-mesh":
          "radial-gradient(at 0% 0%, rgba(11,95,255,0.25) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(123,63,228,0.25) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(0,179,104,0.2) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(255,198,41,0.2) 0px, transparent 50%)",
      },
      borderRadius: {
        xl2: "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 8px 30px -8px rgba(11,18,32,0.12)",
        softer: "0 4px 16px -4px rgba(11,18,32,0.08)",
        glow: "0 0 40px -8px rgba(11,95,255,0.35)",
      },
      animation: {
        "scan-line": "scanLine 2.2s ease-in-out infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "pulse-ring": "pulseRing 1.8s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        scanLine: {
          "0%, 100%": { transform: "translateY(0%)" },
          "50%": { transform: "translateY(100%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.8" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
