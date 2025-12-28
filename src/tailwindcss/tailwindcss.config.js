/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",   // deep navy blue
        secondary: "#F5E6D3", // parchment beige
        accent: "#C08457",    // brown accent
        textDark: "#111827",  // dark text
        textLight: "#6B7280", // gray text
      },
      fontFamily: {
        serif: ['Merriweather', 'serif'], // for titles
        sans: ['Inter', 'sans-serif'],   // for body text
      }
    },
  },
  plugins: [],
}
