import type { Config } from "tailwindcss";

/**
 * Theme tokens are derived directly from Style1/DESIGN.md — the canonical
 * source of truth for color, type, spacing, and motion. Prefer these named
 * tokens over ad-hoc arbitrary utility values in components.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep charcoal/black "the void" surface.
        void: "#0a0b0e",
        // Muted gold/sand accent, used sparingly.
        accent: {
          DEFAULT: "#c79a5e",
          // Convenience low-alpha fill matching {colors.accent-low-alpha}.
          low: "rgba(199, 154, 94, 0.04)",
        },
        // Typographic ramp from DESIGN.md.
        heading: "#f3f4f6", // gray-100 — primary headings
        "text-primary": "#d1d5db", // gray-300 — general text
        "text-secondary": "#9ca3af", // gray-400 — metadata/descriptions
      },
      fontFamily: {
        // Wired to next/font CSS variables set in app/layout.tsx.
        serif: ["var(--font-playfair)", "Playfair Display", "serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      fontWeight: {
        light: "300",
        normal: "400",
        medium: "500",
      },
      letterSpacing: {
        tight: "-0.025em",
        wide: "0.025em",
      },
      borderRadius: {
        // Sharp, brittle, minimalist ~2px corners.
        sm: "2px",
      },
      spacing: {
        // Section vertical rhythm + card padding.
        section: "6rem",
        card: "2rem",
      },
      transitionDuration: {
        "1200": "1200ms",
      },
      keyframes: {
        // Slow "breathing" pulse for ambient light blobs.
        breathe: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        "breathe-slow": "breathe 8s ease-in-out infinite",
        "breathe-slower": "breathe 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
