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
        bloomz: {
          // Updated core palette
          blue:     "#7ceeff",   // was #6FCCE8 — now bright cyan
          teal:     "#3da5c0",   // was #4A8BA2 — updated mid-cyan
          coral:    "#ff6b6b",   // was #E86C6C — slightly more vivid
          green:    "#4be39a",   // was #A2C625 — now mint green
          light:    "#E8F5FA",
          dark:     "#0e1b2a",   // was #1F3A4A
          night:    "#06101f",   // was #060D1A
          "night-2":"#0e1b2a",   // was #0B1829
          "night-3":"#111e30",   // was #0F2236
          // Explicit aliases for new palette
          bg:       "#06101f",
          "bg-soft":"#0e1b2a",
          mint:     "#4be39a",
          sky:      "#7ceeff",
        },
      },
      fontFamily: {
        quicksand:  ["var(--font-quicksand)", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
        playfair:   ["var(--font-playfair)", "serif"],
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%":      { opacity: "0.4", transform: "scale(1.5)" },
        },
        blobDrift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%":      { transform: "translate(20px, -30px) scale(1.04)" },
          "66%":      { transform: "translate(-15px, 15px) scale(0.96)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition:  "200% center" },
        },
        orbitSpin: {
          "0%":   { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        slideLeft: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        slideRight: {
          "0%":   { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%":      { opacity: "1",   transform: "scale(1.08)" },
        },
        scanline: {
          "0%":   { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        glowBreath: {
          "0%, 100%": { opacity: "0.5" },
          "50%":      { opacity: "1" },
        },
      },
      animation: {
        "fade-up":     "fadeUp 0.65s ease forwards",
        "fade-in":     "fadeIn 0.65s ease forwards",
        marquee:       "marquee 28s linear infinite",
        float:         "float 5s ease-in-out infinite",
        "pulse-dot":   "pulseDot 2s ease-in-out infinite",
        blob:          "blobDrift 9s ease-in-out infinite",
        shimmer:       "shimmer 2.5s linear infinite",
        "orbit-spin":  "orbitSpin 20s linear infinite",
        "slide-left":  "slideLeft 30s linear infinite",
        "slide-right": "slideRight 30s linear infinite",
        "glow-pulse":  "glowPulse 3s ease-in-out infinite",
        scanline:      "scanline 3s linear infinite",
        "glow-breath": "glowBreath 3s ease-in-out infinite",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(160deg, #06101f 0%, #0e1b2a 55%, #111e30 100%)",
        "brand-gradient":
          "linear-gradient(135deg, #4be39a 0%, #7ceeff 100%)",
        "blue-wave":
          "linear-gradient(135deg, #7ceeff 0%, #3da5c0 100%)",
        "coral-gradient":
          "linear-gradient(135deg, #ff6b6b 0%, #d45a5a 100%)",
        "teal-gradient":
          "linear-gradient(135deg, #3da5c0 0%, #2a8099 100%)",
      },
      boxShadow: {
        card:         "0 4px 24px rgba(124,238,255,0.12)",
        "card-hover": "0 12px 40px rgba(124,238,255,0.22)",
        coral:        "0 4px 20px rgba(255,107,107,0.3)",
        blue:         "0 4px 20px rgba(124,238,255,0.35)",
        "glow-blue":  "0 0 30px rgba(124,238,255,0.45), 0 0 60px rgba(124,238,255,0.15)",
        "glow-green": "0 0 30px rgba(75,227,154,0.4), 0 0 60px rgba(75,227,154,0.15)",
        "glow-teal":  "0 0 30px rgba(61,165,192,0.35), 0 0 60px rgba(61,165,192,0.12)",
        "glow-coral": "0 0 30px rgba(255,107,107,0.4), 0 0 60px rgba(255,107,107,0.15)",
        "glass":      "0 8px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.07)",
        "glass-green":"0 8px 40px rgba(0,0,0,0.45), 0 0 30px rgba(75,227,154,0.08), inset 0 1px 0 rgba(255,255,255,0.07)",
      },
    },
  },
  plugins: [],
};

export default config;
