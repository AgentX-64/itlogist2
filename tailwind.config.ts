import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      colors: {
        itologist: {
          teal: "#0D9488",
          tealDark: "#0F766E",
          navy: "#0F172A"
        }
      }
    }
  },
  plugins: []
};

export default config;
