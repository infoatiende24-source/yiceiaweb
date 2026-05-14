import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090A0B",
        bone: "#F5F0E8",
        mist: "#D8D0C6",
        smoke: "#17191D",
        rose: "#D596A7",
        moss: "#8E9277",
        gold: "#D6B16D",
        ember: "#9F6B4E"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(0,0,0,.28)",
        glow: "0 0 80px rgba(214,177,109,.18)"
      },
      backgroundImage: {
        veil: "radial-gradient(circle at top left, rgba(213,150,167,.22), transparent 34%), radial-gradient(circle at bottom right, rgba(214,177,109,.16), transparent 30%)"
      }
    }
  },
  plugins: []
};
export default config;
