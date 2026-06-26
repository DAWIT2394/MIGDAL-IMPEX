/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#1e3a8a", // Deep Corporate Blue
        secondary: "#3b82f6", // Bright Blue
        dark: "#111827", // Dark Gray/Black
        accent: "#f59e0b", // Gold/Amber for CTAs
      },
    },
  },
  plugins: [],
}