/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
    "./lib/**/*.{js,jsx,ts,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        void: {
          50: "#e8ece9",
          100: "#bfc7c1",
          200: "#8a958d",
          300: "#5a6661",
          400: "#3a4641",
          500: "#1f2a25",
          600: "#141c19",
          700: "#0d1310",
          800: "#080b09",
          900: "#040605"
        },
        moss: {
          50: "#eef4ee",
          100: "#cde0d3",
          200: "#a3c2ad",
          300: "#7a9b8e",
          400: "#5a8270",
          500: "#406356",
          600: "#2f4a40",
          700: "#1f342c",
          800: "#15241e",
          900: "#0c1612"
        },
        signal: {
          glow: "#dfeae0",
          warm: "#f4e9c8",
          cold: "#cfe5d6"
        }
      },
      fontFamily: {
        // Two personalities only: a cinematic serif + a futuristic mono.
        serif: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        display: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        body: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        mono: ["var(--font-mono)", "Space Mono", "monospace"]
      },
      letterSpacing: {
        signal: "0.22em",
        archive: "0.12em"
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "45%": { opacity: "0.92" },
          "47%": { opacity: "0.6" },
          "49%": { opacity: "0.98" },
          "51%": { opacity: "0.75" }
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(-2%, -1.5%, 0)" },
          "100%": { transform: "translate3d(0,0,0)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" }
        },
        breathe: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(1.02)" }
        },
        "warm-breathe": {
          "0%, 100%": { opacity: "0.28" },
          "50%": { opacity: "0.6" }
        },
        "pulse-signal": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
          "50%": { transform: "scale(2.4)", opacity: "0" }
        },
        sweep: {
          "0%": { transform: "translateY(-12%)", opacity: "0" },
          "20%": { opacity: "0.5" },
          "80%": { opacity: "0.5" },
          "100%": { transform: "translateY(112%)", opacity: "0" }
        }
      },
      animation: {
        flicker: "flicker 6s ease-in-out infinite",
        drift: "drift 22s ease-in-out infinite",
        scan: "scan 9s linear infinite",
        breathe: "breathe 7s ease-in-out infinite",
        "warm-breathe": "warm-breathe 11s ease-in-out infinite",
        "pulse-signal": "pulse-signal 2.6s ease-out infinite",
        sweep: "sweep 14s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
