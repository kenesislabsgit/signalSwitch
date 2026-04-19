import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#edf2fa",
          surface: "rgba(255,255,255,0.28)",
          panel: "rgba(255,255,255,0.42)",
          ink: "#11263b",
          body: "#4a6382",
          muted: "#8498b5",
          teal: "#1cb5c9",
          cyan: "#6dcff6",
          fire: "#ff5c7c",
          gold: "#eab841",
          success: "#10b981"
        }
      },
      boxShadow: {
        glass: "0 8px 32px rgba(15,23,42,0.10), inset 0 1px 0 rgba(255,255,255,0.5)",
        "glass-strong": "0 16px 48px rgba(15,23,42,0.14), inset 0 1px 0 rgba(255,255,255,0.6)",
        "glow-teal": "0 0 0 1px rgba(28,181,201,0.2), 0 8px 40px rgba(28,181,201,0.18)",
        "glow-fire": "0 0 0 1px rgba(255,92,124,0.18), 0 8px 40px rgba(255,92,124,0.14)"
      },
      backdropBlur: {
        glass: "20px"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "slide-right": {
          "0%": { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        "breathe": {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" }
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      },
      animation: {
        "fade-up": "fade-up 400ms cubic-bezier(0.16,1,0.3,1)",
        "slide-right": "slide-right 350ms cubic-bezier(0.16,1,0.3,1)",
        "breathe": "breathe 2.4s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
