// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'felix-purple': '#4F46E5',
      },
    },
  },
  plugins: [
    // This plugin adds the 'scrollbar-hide' utility
    function({ addUtilities }) {
      const newUtilities = {
        '.scrollbar-hide': {
          /* For IE, Edge and Firefox */
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          /* For Chrome, Safari and Opera */
          '&::-webkit-scrollbar': {
            display: 'none',
          }
        }
      }
      addUtilities(newUtilities)
    }
  ],
}