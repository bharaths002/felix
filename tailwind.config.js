/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        felix: {
          purple: '#5744f6',
          blue: '#1e3a8a',
          lightgray: '#f5f7fa',
          darkgray: '#4b5563',
          formborder: '#d1d5db',
        }
      }
    },
  },
  plugins: [],
}