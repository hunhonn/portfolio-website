/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        surface: "#0C0C0C",
      },
      fontFamily: {
        display: ['"Windraw Aesthetic"', "serif"],
        mono: ['"JetBrains Mono"', "monospace"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
