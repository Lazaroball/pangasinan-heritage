import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1F5D42",
          dark: "#164633",
          light: "#2E7D57",
        },
        sage: "#A8C5B5",
        mint: "#E8F3EC",
        background: {
          DEFAULT: "#F8FAF8",
          surface: "#FFFFFF",
        },
        surface: "#FFFFFF",
        text: {
          primary: "#1F2933",
          secondary: "#4B5563",
          muted: "#6B7280",
        },
        border: {
          DEFAULT: "#D9E5DE",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      borderRadius: {
        card: "0.75rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(31, 41, 51, 0.06), 0 4px 12px rgba(31, 41, 51, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;