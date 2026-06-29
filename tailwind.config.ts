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
        void: "#050810",
        abyss: "#080C18",
        deep: "#0D1220",
        surface: "#111827",
        overlay: "#1a2235",
        amber: {
          DEFAULT: "#F59E0B",
          bright: "#FBBF24",
          dim: "rgba(245,158,11,0.08)",
          glow: "rgba(245,158,11,0.15)",
          border: "rgba(245,158,11,0.2)",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.06)",
          amber: "rgba(245,158,11,0.2)",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        condensed: ["Barlow Condensed", "sans-serif"],
        sans: ["Inter", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        "2xs": ["10px", "1.4"],
        xs: ["12px", "1.5"],
        sm: ["14px", "1.6"],
        base: ["16px", "1.6"],
        lg: ["18px", "1.6"],
        xl: ["20px", "1.5"],
        "2xl": ["24px", "1.4"],
        "3xl": ["32px", "1.3"],
        "4xl": ["40px", "1.2"],
        "5xl": ["48px", "1.1"],
        "6xl": ["64px", "1.0"],
        "7xl": ["80px", "0.95"],
        "8xl": ["96px", "0.9"],
        "9xl": ["128px", "0.85"],
      },
      spacing: {
        "18": "72px",
        "22": "88px",
        "26": "104px",
        "30": "120px",
        "34": "136px",
        "38": "152px",
        "42": "168px",
        "46": "184px",
        "50": "200px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      transitionDuration: {
        scene: "1200ms",
      },
      animation: {
        "pulse-amber": "pulse-amber 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "orbit-cw": "orbit-cw 12s linear infinite",
        "orbit-ccw": "orbit-ccw 18s linear infinite",
        "flow-line": "flow-line 2s linear infinite",
        "blink-cursor": "blink-cursor 1.2s step-end infinite",
      },
      keyframes: {
        "pulse-amber": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        "orbit-cw": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "orbit-ccw": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
        "flow-line": {
          "0%": { "stroke-dashoffset": "100" },
          "100%": { "stroke-dashoffset": "0" },
        },
        "blink-cursor": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      backgroundImage: {
        "engineering-grid":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "cad-grid":
          "linear-gradient(rgba(245,158,11,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.06) 1px, transparent 1px)",
        "amber-radial":
          "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(245,158,11,0.08) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid-48": "48px 48px",
        "grid-40": "40px 40px",
        "grid-16": "16px 16px",
      },
    },
  },
  plugins: [],
};

export default config;
