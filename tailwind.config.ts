import type { Config } from "tailwindcss";
/** The Margin — newsprint, ink, vermilion. Playfair Display / Source Serif 4 / Inter. */
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1280px" } },
    extend: {
      colors: { paper: "#F7F5F0", ink: "#141414", red: { DEFAULT: "#E5382D", dark: "#C42A20" }, rule: "#DAD5CA", mute: "#6B665D" },
      fontFamily: { display: ['"Playfair Display"', "Georgia", "serif"], serif: ['"Source Serif 4"', "Georgia", "serif"], sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
} satisfies Config;
