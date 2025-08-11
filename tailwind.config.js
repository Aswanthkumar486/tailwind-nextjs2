/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",   // Next.js pages
    "./components/**/*.{js,ts,jsx,tsx}", // Your components folder
    "./app/**/*.{js,ts,jsx,tsx}",     // If you use the Next.js app directory
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
