import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0F5C3F", dark: "#0A4430", tint: "#E7F0EB" },
        sand: { DEFAULT: "#F5EFE6", deep: "#EBE2D3" },
        accent: { DEFAULT: "#E9A23B", dark: "#D4912C" },
        ink: "#1A1A1A",
        muted: "#6B6B6B",
        alert: { DEFAULT: "#B42318", tint: "#FDECEA" },
      },
      fontFamily: {
        heading: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
} satisfies Config;
