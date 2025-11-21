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
          DEFAULT: '#3B82F6',
          dark: '#1E40AF',
        },
        accent: {
          DEFAULT: '#F97316',
          dark: '#EA580C',
        },
        dark: {
          DEFAULT: '#0F172A',
          light: '#1E293B',
        }
      },
    },
  },
  plugins: [],
}
