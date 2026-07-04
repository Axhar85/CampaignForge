import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211b",
        moss: "#315f45",
        mint: "#dff5e8",
        coral: "#ef6f61",
        amber: "#f5ba4d",
        sky: "#bde5ff",
        paper: "#f8f7f2"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 33, 27, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
