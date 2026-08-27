import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Streetzgeeks "Calm Blue" palette (ref: Healthiqo-style UI)
        navy: {
          900: "#16294F", // headlines
          700: "#2B4373", // sub-headings
        },
        primary: {
          50: "#F1F6FD",
          100: "#E3ECF8",
          200: "#CBDCF5",
          300: "#A9C4EE",
          500: "#6B8AF0", // periwinkle buttons
          600: "#4F74E3", // primary action
          700: "#3B5BC9", // hover
          800: "#2E4694",
        },
        mist: "#F3F7FC", // page background
        calm: {
          green: "#2F7D5F",
          greenbg: "#E4F2EC",
          greenline: "#CBE5D8",
          purple: "#6B5BA8",
          purplebg: "#ECE9F8",
          sand: "#7A5E1E",
          sandbg: "#FBF5E8",
          sandline: "#EFDDBC",
        },
      },
    },
  },
  plugins: [],
};
export default config;
