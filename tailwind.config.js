/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-gabarito)", "system-ui", "sans-serif"],
      },
      spacing: {
        gutter: "clamp(20px, 5vw, 72px)",
      },
      colors: {
        orbital: {
          DEFAULT: "#020409",
          text: "#d3e2ea",
          muted: "#9fb6c3",
          action: "#56cdea",
          message: "#ffc98a",
          line: "#35505f",
        },
        blossom: {
          DEFAULT: "#1b1426",
          text: "#f6e7ee",
          muted: "#b9a5c0",
          action: "#ff9ec4",
          line: "#4a3a55",
        },
        drive: { DEFAULT: "#c99f78", text: "#24170d", action: "#8a2c25" },
        sim: { DEFAULT: "#17305c", text: "#dfe9fb" },
        builds: { DEFAULT: "#e6edef", hover: "#d5e0e3", line: "#9fb0b6" },
        ink: "#14252d",
      },
    },
  },
  plugins: [],
};
