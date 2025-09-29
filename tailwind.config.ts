import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "hsl(240 10% 6%)",
        card: "hsl(240 6% 12%)",
        muted: "hsl(240 4% 28%)",
        text: "hsl(0 0% 98%)",
        accent: "hsl(262 83% 58%)"
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(0,0,0,0.45)"
      },
      borderRadius: {
        "2xl": "1.25rem"
      }
    },
  },
  plugins: [],
};
export default config;
