import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        ink: {
          950: "#0b0f1a",
          900: "#111827",
          800: "#1f2937",
          700: "#374151",
          600: "#4b5563",
          500: "#6b7280",
          200: "#e5e7eb",
          100: "#f3f4f6"
        },
        accent: {
          500: "#38bdf8",
          600: "#0ea5e9",
          700: "#0284c7"
        }
      },
      boxShadow: {
        "lift": "0 20px 60px rgba(15, 23, 42, 0.35)",
        "soft": "0 12px 32px rgba(15, 23, 42, 0.2)"
      }
    }
  },
  plugins: []
};

export default config;
