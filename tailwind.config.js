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
          DEFAULT: "#FAF7F2",
          subtle: "#F5EFE4",
          parchment: "#F0E7D9",
          elevated: "#FFFFFF",
        },
        stone: {
          border: "#D8CFC2",
          dark: "#B9ADA0",
          muted: "#787068",
          light: "#EAE2D6",
        },
        ink: {
          DEFAULT: "#1A171B",
          secondary: "#4A433E",
          muted: "#787068",
        },
        // Physarum Ochre accent matching the archival monograph PDF
        plum: {
          DEFAULT: "#B87A00",
          hover: "#966200",
          bright: "#F8B808",
          soft: "#F5EFE4",
          border: "#D8CFC2",
        },
      },
      fontFamily: {
        serif: ["var(--font-alegreya)", "Georgia", "serif"],
        sans: ["var(--font-lora)", "Georgia", "serif"],
        mono: [
          "var(--font-jetbrains)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      transitionTimingFunction: {
        organic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
