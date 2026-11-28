import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "var(--bg-ivory)",
        sage: "var(--sage-primary)",
        tint: "var(--sage-tint)",
        "on-sage": "var(--text-on-sage)",
      },
      fontFamily: {
        display: ["var(--font-garamond)", "EB Garamond", "serif"],
        script: ["Sabrina", "var(--font-garamond)", "EB Garamond", "serif"],
        body: ["Google Sans Flex", "var(--font-dm)", "DM Sans", "system-ui", "sans-serif"],
        sub: ["var(--font-dm)", "DM Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
