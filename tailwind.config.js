/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        jiva: {
          page: "#f3f3f4",
          surface: "#ffffff",
          mint: "#c7ded7",
          mintStrong: "#b3d9ce",
          green: "#006b48",
          orange: "#f28f00",
          dark: "#263238",
          input: "#f4f5f6",
          blue: "#0052fb"
        }
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 23, 42, 0.04)"
      }
    }
  },
  plugins: []
};
