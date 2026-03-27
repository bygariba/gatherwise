import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#f4efe7",
        panel: "#fbf7f1",
        ink: "#1f1b16",
        muted: "#6f665c",
        line: "#ddd1c4",
        accent: {
          DEFAULT: "#b86a3b",
          soft: "#ecd1c0"
        },
        sage: "#8d9b84",
        dusk: "#404651"
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem",
        "3xl": "2.5rem"
      },
      fontFamily: {
        sans: ["Avenir Next", "Nunito Sans", "Segoe UI", "sans-serif"],
        serif: [
          "Iowan Old Style",
          "Palatino Linotype",
          "Book Antiqua",
          "Georgia",
          "serif"
        ]
      },
      boxShadow: {
        card: "0 10px 40px rgba(63, 40, 26, 0.08)"
      },
      backgroundImage: {
        paper:
          "radial-gradient(circle at top left, rgba(184,106,59,0.14), transparent 35%), linear-gradient(135deg, rgba(255,255,255,0.74), rgba(255,255,255,0.34))"
      }
    }
  },
  plugins: []
};

export default config;
