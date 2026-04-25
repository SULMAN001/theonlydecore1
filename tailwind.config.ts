import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: "#D4AF37",
          cream: "#FDFBF7",       // updated
          charcoal: "#1A1A1A",    // updated
          sand: "#E5D3B3",
          goldLight: "#E5C76B",   // added
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"], // keep consistent
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      keyframes: {
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.1)" },
        },
      },
      animation: {
        "slow-zoom": "slow-zoom 20s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;