/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./payment.html",
    "./talents.html",
    "./404.html",
    "./assets/js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        "trust-navy": "#0A192F",
        "success-emerald": "#10B981",
        "slate-gray": "#475569",
        "paper-white": "#FFFFFF",
        "soft-grey": "#F8FAFC",
        "accent-emerald-dark": "#059669",
        "navy-light": "#172A45",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
