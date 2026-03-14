import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "deep-ocean": "#02040F",
        "electric-cyan": "#00E5FF",
        "coral-blush": "#FF3B7A",
        "surface": "#EAF4FF"
      },
      boxShadow: {
        "glass": "0 12px 40px rgba(0, 0, 0, 0.35)",
        "glow": "0 0 32px rgba(0, 229, 255, 0.35)"
      },
      backdropBlur: {
        "xl": "22px"
      },
      keyframes: {
        "slow-float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        "slow-float": "slow-float 12s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
