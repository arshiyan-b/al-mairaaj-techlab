const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        sans: ['"Figtree Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      // Values for light and dark are in src/index.css. "board" is the colour of
      // the exam board whose page this is, set by a b-caie, b-akueb or b-pearson class.
      colors: {
        page: v("page"), card: v("card"), mist: v("mist"), ink: v("ink"), muted: v("muted"), line: v("line"),
        sea: v("sea"), solid: v("solid"), onsolid: v("onsolid"), bad: v("bad"), good: v("good"), board: v("board"),
        abyss: "#0a0c20", panel: "#12152f", haze: "#a9afd8", marigold: "#ffc247", coral: "#ff8e7a",
      },
    },
  },
  plugins: [],
};
