/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF6EE",
        sand: "#F1E9DB",
        ink: "#2B2419",
        inksoft: "#6a5f4e",
        gold: "#B89846",
        goldd: "#9b7e2c",
        goldl: "#E2C982",
        feat1: "#EFD99B",
        feat2: "#DCBB6E",
        featink: "#473a1c",
        anchor: "#2B2419",
        anchord: "#1C160C",
        blush: "#ECE0C9",
        rose: "#D49A95",
        rosesoft: "#F4DEDA",
        muted: "#9b8f78",
        cream: "#FBF6EA",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-jost)", "sans-serif"],
        script: ["var(--font-parisienne)", "cursive"],
      },
      maxWidth: {
        site: "1280px",
      },
    },
  },
  plugins: [],
};
