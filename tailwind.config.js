module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        "8xl": "90rem",
      },
      colors: {
        primary: "#09322C",
        secondary: "#2C7865",
        accent: "#D96B27",
        background: "#FAF9F6",
        pine: {
          DEFAULT: "#09322C",
          deep: "#051B18",
          light: "#124A42",
        },
        teal: {
          brand: "#2C7865",
          mint: "#E7F4EF",
          bright: "#52D1A6",
        },
        stoneware: {
          DEFAULT: "#FAF9F6",
          subtle: "#F1F4F1",
          line: "#DEE6E1",
        },
        saffron: {
          DEFAULT: "#D96B27",
          tint: "#FFF3EB",
        },
      },
      fontFamily: {
        serif: ["'Fraunces'", "Georgia", "serif"],
        heading: ["'Fraunces'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        body: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 12px -2px rgba(9, 50, 44, 0.06)",
        elevated: "0 16px 40px -12px rgba(9, 50, 44, 0.14)",
      },
    },
  },
  darkMode: "class",
  plugins: [],
}
