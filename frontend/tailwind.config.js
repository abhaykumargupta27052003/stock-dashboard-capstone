/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0f766e",
        accent: "#f97316",
        darkbg: "#0b1220"
      }
    }
  },
  plugins: []
};
