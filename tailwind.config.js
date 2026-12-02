/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F0E7D9",
          subtle: "#E8DDD0",
          elevated: "#FAF6F0",
        },
        stone: {
          border: "#D8CEBE",
          muted: "#6F685F",
          light: "#EAE0D1",
        },
        ink: {
          DEFAULT: "#1A171B",
          secondary: "#423D45",
          muted: "#6E6773",
        },
        // Physarum Ochre / Gold accent sampled directly from the 8-bit slime mold sprite
        plum: {
          DEFAULT: "#C88800",
          hover: "#A87000",
          bright: "#F8B808",
          soft: "#FAF0D4",
          border: "#E5C675",
        },
      },
      fontFamily: {
        serif: ["var(--font-alegreya)", "Georgia", "serif"],
        sans: ["var(--font-lora)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      transitionTimingFunction: {
        organic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
