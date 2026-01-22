/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js}", "./index.html"],
  theme: {
    extend: {
      colors: {
        'mint-coala': '#3b82f6',
        'bamboo': '#10b981',
        'accent': '#f59e0b',
      },
    },
  },
  plugins: [
    require("tailwind-animate"),
  ],
}