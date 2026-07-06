/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // Brand
        primary: "#1E3A8A",       // Royal Blue
        primaryDark: "#1E40AF",
        primaryLight: "#DBEAFE",

        // Secondary
        secondary: "#0F766E",     // Professional Teal
        accent: "#F59E0B",        // Gold

        // Backgrounds
        background: "#F8FAFC",
        surface: "#FFFFFF",

        // Text
        textDark: "#111827",
        text: "#374151",
        textLight: "#6B7280",

        // Border
        border: "#E5E7EB",

        // Status
        success: "#16A34A",
        warning: "#D97706",
        error: "#DC2626",
        info: "#0284C7",
      },

      fontFamily: {
        heading: ["Merriweather", "serif"],
        body: ["Inter", "sans-serif"],
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },

      boxShadow: {
        card: "0 4px 20px rgba(0,0,0,0.08)",
        navbar: "0 2px 10px rgba(0,0,0,0.05)",
      },
    },
  },

  plugins: [],
};