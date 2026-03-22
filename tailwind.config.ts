import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#0A0A0A",
          secondary: "#1A1A1A",
          card: "#2A2A2A",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8D48B",
          dark: "#A08530",
        },
        text: {
          primary: "#F5F5F5",
          secondary: "#A0A0A0",
        },
        error: "#E53E3E",
        success: "#38A169",
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "sans-serif"],
        body: ["var(--font-noto-sans-jp)", "sans-serif"],
      },
      fontSize: {
        "hero-desktop": [
          "4rem",
          { lineHeight: "1.1", letterSpacing: "0.05em" },
        ],
        "hero-mobile": [
          "2rem",
          { lineHeight: "1.2", letterSpacing: "0.05em" },
        ],
      },
      letterSpacing: {
        heading: "0.05em",
        wide: "0.1em",
        body: "0.02em",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "gold-glow": "goldGlow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        goldGlow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(201, 168, 76, 0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(201, 168, 76, 0.6)" },
        },
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #C9A84C 0%, #E8D48B 50%, #C9A84C 100%)",
        "dark-gradient": "linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
