/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070e17",
          900: "#0C1928", // Brand Primary
          850: "#0f2034",
          800: "#13263c",
          700: "#1b3655",
          600: "#254870",
          500: "#366498",
          100: "#e8eff7",
          50: "#f4f7fb",
        },
        yellow: {
          brand: "#F5C400", // Brand Secondary (Safety Yellow)
          hover: "#e5b700",
          light: "#fff3bf",
          subtle: "#fffbeb",
        },
        safetyOrange: {
          brand: "#E87524", // Brand Accent (Safety Orange)
          hover: "#d16215",
          light: "#ffedd5",
        },
        industrial: {
          bg: "#F1F5F9", // Brand Background
          card: "#FFFFFF",
          text: "#172033", // Brand Main Text
          muted: "#5B6B82",
          border: "#E2E8F0",
          darkBorder: "#1E293B",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        heading: [
          "Barlow",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(12, 25, 40, 0.06), 0 1px 2px 0 rgba(12, 25, 40, 0.04)",
        card: "0 4px 12px 0 rgba(12, 25, 40, 0.08)",
        cardHover: "0 12px 24px -4px rgba(12, 25, 40, 0.12), 0 4px 8px -2px rgba(12, 25, 40, 0.06)",
        yellowGlow: "0 0 20px rgba(245, 196, 0, 0.35)",
        orangeGlow: "0 0 20px rgba(232, 117, 36, 0.35)",
      },
      keyframes: {
        shimmer: {
          "100%": {
            transform: "translateX(100%)",
          },
        },
        pulseSlow: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.6 },
        },
      },
      animation: {
        shimmer: "shimmer 2s infinite",
        pulseSlow: "pulseSlow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
