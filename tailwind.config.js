const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Lexend Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      // The Al Mairaaj palette. Values for light and dark are in src/index.css.
      colors: {
        page: v("page"), mist: v("mist"), ink: v("ink"), muted: v("muted"), line: v("line"),
        sea: v("sea"), solid: v("solid"), onsolid: v("onsolid"), bad: v("bad"),
        abyss: "#041b1c", deep: "#0b3b3a", haze: "#a9c6c2", marigold: "#f2b441", coral: "#ff8f73",
      },
    },
  },
  plugins: [],
};
