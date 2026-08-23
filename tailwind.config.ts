import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#06080D",
        panel: "#0E1424",
        panel2: "#121A30",
        edge: "#1E2A45",
        text: "#E8ECF4",
        muted: "#8993A8",
        cyan: "#2DE2E6",
        violet: "#7C5CFF",
        mint: "#34F5A0",
        amber: "#FFB020",
      },
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgba(45,226,230,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,226,230,0.06) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(124,92,255,0.25), transparent 60%)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(45,226,230,0.15), 0 0 40px rgba(45,226,230,0.08)",
        "glow-violet": "0 0 0 1px rgba(124,92,255,0.2), 0 0 40px rgba(124,92,255,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;