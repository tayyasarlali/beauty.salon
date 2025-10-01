/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"], // Clean & modern font
        serif: ["Playfair Display", "serif"], // Elegant headings
      },
      colors: {
        primary: "#ec4899", // Tailwind pink-500
        secondary: "#9333ea", // Tailwind purple-600
        accent: "#f59e0b", // Amber (for highlights)
        dark: "#1f2937", // Gray-800
        light: "#f9fafb", // Gray-50
      },
      boxShadow: {
        soft: "0 4px 20px rgba(0,0,0,0.05)",
        card: "0 6px 25px rgba(0,0,0,0.08)",
        glow: "0 0 20px rgba(236,72,153,0.5)", // pink glow effect
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
    },
  },
  plugins: [],
};
