module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,mdx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        cloud: "#f8fafc"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.12)"
      },
      backgroundImage: {
        "tech-grid": "linear-gradient(rgba(16,24,40,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(16,24,40,.07) 1px, transparent 1px)"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};
