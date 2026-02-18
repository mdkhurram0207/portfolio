/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030303", 
        "card-bg": "rgba(255, 255, 255, 0.03)",
        "card-border": "rgba(255, 255, 255, 0.05)",
        primary: "#3b82f6", // Electric blue
        "primary-glow": "rgba(59, 130, 246, 0.5)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
      }
    },
  },
  plugins: [],
}
