import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7ff", 100: "#d9ecff", 200: "#bcdfff", 300: "#8ecaff",
          400: "#59abff", 500: "#2f8aff", 600: "#176bf2", 700: "#1356cc",
          800: "#1547a3", 900: "#163e80", 950: "#0e2752"
        },
        ink: {
          50: "#f6f7f9", 100: "#eceef2", 200: "#d5d9e2", 300: "#b1b8c8",
          400: "#8791a8", 500: "#67718a", 600: "#525a72", 700: "#43495d",
          800: "#393e4f", 900: "#0b1020"
        },
        risk: { high: "#dc2626", medium: "#f59e0b", low: "#16a34a" }
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Helvetica", "Arial", "sans-serif"]
      },
      boxShadow: { soft: "0 1px 2px rgba(11,16,32,.06), 0 4px 16px rgba(11,16,32,.06)" }
    }
  },
  plugins: []
};
export default config;
