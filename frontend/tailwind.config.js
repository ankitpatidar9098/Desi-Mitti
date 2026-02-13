/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4CAF50", // Soft green
        primaryDark: "#388E3C",
        secondary: "#8BC34A",
        accent: "#FFC107",
        background: "#F9FAFB",
        surface: "#FFFFFF",
        text: "#1F2937",
        textLight: "#6B7280",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
}
