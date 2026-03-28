/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0ea5e9', // Medical standard blue
          foreground: '#ffffff',
          dark: '#0284c7'
        },
        secondary: {
          DEFAULT: '#f1f5f9',
          foreground: '#0f172a',
        }
      }
    },
  },
  plugins: [],
}
