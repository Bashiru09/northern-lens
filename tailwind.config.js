/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    fontFamily: { sans: ["DM Sans", "sans-serif"], display: ["Space Grotesk", "sans-serif"] },
    colors: { ink: "#f5f8fc", panel: "#ffffff", lime: "#2463eb", muted: "#8d9b93" }
  }},
  plugins: []
};