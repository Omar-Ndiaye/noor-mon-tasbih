/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: "#052e2b",
        },
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        arabic: ["Amiri", "Noto Naskh Arabic", "Tahoma", "sans-serif"],
      },
    },
  },
  plugins: [],
};
