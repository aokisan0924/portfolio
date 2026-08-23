import type { Config } from "tailwindcss";

const withOpacity = (variable: string) =>
  `rgb(var(${variable}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: withOpacity("--bg"),
        surface: withOpacity("--surface"),
        surface2: withOpacity("--surface-2"),
        border: withOpacity("--border"),
        text: withOpacity("--text"),
        muted: withOpacity("--muted"),
        primary: withOpacity("--primary"),
        accent: withOpacity("--accent"),
        success: withOpacity("--success"),
      },
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        card: "0 14px 40px rgb(15 23 42 / 0.08)",
        "card-dark": "0 20px 50px rgb(0 0 0 / 0.22)",
        glow: "0 0 50px rgb(var(--primary) / 0.18)",
      },
      backgroundImage: {
        "hero-light":
          "radial-gradient(circle at 20% 10%, rgb(var(--primary) / 0.16), transparent 32%), radial-gradient(circle at 80% 20%, rgb(var(--accent) / 0.13), transparent 35%)",
      },
    },
  },
  plugins: [],
};

export default config;
