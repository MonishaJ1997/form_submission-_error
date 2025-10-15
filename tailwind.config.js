/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",   // Tailwind blue-900
        secondary: "#2563EB", // Tailwind blue-600
        accent: "#F59E0B",    // Tailwind amber-500
        danger: "#DC2626",    // Tailwind red-600
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

