/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Schibsted Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Source Serif 4"', "Georgia", "serif"],
      },
      colors: {
        page: "#F5F6F8",
        ink: "#171B22",
        muted: "#5A6472",
        line: "#D8DDE4",
        accent: { DEFAULT: "#2342C8", dark: "#1B35A3" },
        mark: "#FFEC99",
      },
    },
  },
  plugins: [],
};