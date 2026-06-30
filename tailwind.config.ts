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
        void:           "#03040a",
        abyss:          "#07080f",
        deep:           "#0c0f1d",
        surface:        "#10142a",
        panel:          "#141930",
        border:         "#1e2547",
        muted:          "#252d52",
        // Primary - electric violet
        primary:        "#6d28d9",
        "primary-light":"#8b5cf6",
        "primary-glow": "#a78bfa",
        // Accent - cyan aurora
        accent:         "#0891b2",
        "accent-light": "#06b6d4",
        "accent-glow":  "#22d3ee",
        // Warm - amber/gold
        warm:           "#d97706",
        "warm-light":   "#f59e0b",
        "warm-glow":    "#fbbf24",
        // Success - emerald
        success:        "#059669",
        "success-light":"#10b981",
        "success-glow": "#34d399",
        // Danger
        danger:         "#dc2626",
        "danger-light": "#ef4444",
        // Text
        "text-primary":   "#eef2ff",
        "text-secondary": "#a5b4fc",
        "text-muted":     "#6b7280",
        "text-faint":     "#374151",
      },
      fontFamily: {
        display: ["'Syne'", "'Space Grotesk'", "system-ui", "sans-serif"],
        body:    ["'Inter'", "system-ui", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 120% 80% at 50% -20%, rgba(109,40,217,0.35) 0%, rgba(8,145,178,0.15) 40%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(109,40,217,0.12) 0%, rgba(8,145,178,0.06) 100%)",
        "glow-primary":
          "radial-gradient(circle, rgba(109,40,217,0.4) 0%, transparent 70%)",
        "glow-accent":
          "radial-gradient(circle, rgba(8,145,178,0.4) 0%, transparent 70%)",
        "grid-dots":
          "radial-gradient(rgba(139,92,246,0.15) 1px, transparent 1px)",
        "scan-gradient":
          "linear-gradient(180deg, transparent 0%, rgba(109,40,217,0.05) 50%, transparent 100%)",
      },
      backgroundSize: {
        "dots": "32px 32px",
      },
      boxShadow: {
        "primary-glow":  "0 0 40px rgba(109,40,217,0.5), 0 0 80px rgba(109,40,217,0.2)",
        "accent-glow":   "0 0 40px rgba(8,145,178,0.5), 0 0 80px rgba(8,145,178,0.2)",
        "warm-glow":     "0 0 40px rgba(217,119,6,0.5), 0 0 80px rgba(217,119,6,0.2)",
        "success-glow":  "0 0 40px rgba(5,150,105,0.5), 0 0 80px rgba(5,150,105,0.2)",
        "card":          "0 8px 48px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
        "card-hover":    "0 20px 80px rgba(0,0,0,0.8), 0 0 40px rgba(109,40,217,0.15), inset 0 1px 0 rgba(255,255,255,0.08)",
        "inner-primary": "inset 0 0 40px rgba(109,40,217,0.1)",
        "button":        "0 4px 24px rgba(109,40,217,0.4)",
      },
      animation: {
        // Ambient
        "float-slow":     "floatSlow 8s ease-in-out infinite",
        "float-med":      "floatSlow 6s ease-in-out 1s infinite",
        "float-fast":     "floatSlow 4s ease-in-out 2s infinite",
        "spin-slow":      "spin 25s linear infinite",
        "spin-reverse":   "spinReverse 20s linear infinite",
        "pulse-slow":     "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        "ping-slow":      "ping 2.5s cubic-bezier(0,0,0.2,1) infinite",
        // Text
        "shimmer":        "shimmer 3s linear infinite",
        "typewriter":     "typewriter 2s steps(30) forwards",
        "blink":          "blink 1s step-end infinite",
        "scramble":       "scramble 0.5s steps(10) forwards",
        // UI
        "slide-up":       "slideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-down":     "slideDown 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-left":     "slideLeft 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-right":    "slideRight 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "scale-in":       "scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards",
        "fade-in":        "fadeIn 0.5s ease forwards",
        // Special
        "gradient-x":     "gradientX 6s ease infinite",
        "border-spin":    "borderSpin 4s linear infinite",
        "radar-ping":     "radarPing 2s ease-out infinite",
        "streak-fire":    "streakFire 1.5s ease-in-out infinite",
        "count-up":       "countUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "progress-fill":  "progressFill 1.2s cubic-bezier(0.16,1,0.3,1) forwards",
        "card-enter":     "cardEnter 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "glow-pulse":     "glowPulse 3s ease-in-out infinite",
        "orb-drift":      "orbDrift 12s ease-in-out infinite",
        "grid-move":      "gridMove 20s linear infinite",
        "underline-grow": "underlineGrow 0.4s ease forwards",
        "bounce-soft":    "bounceSoft 2s ease-in-out infinite",
        "rotate-3d":      "rotate3d 6s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%,100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%":     { transform: "translateY(-18px) rotate(1deg)" },
          "66%":     { transform: "translateY(-8px) rotate(-1deg)" },
        },
        spinReverse: {
          from: { transform: "rotate(360deg)" },
          to:   { transform: "rotate(0deg)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(32px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          from: { opacity: "0", transform: "translateY(-32px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        slideLeft: {
          from: { opacity: "0", transform: "translateX(32px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        slideRight: {
          from: { opacity: "0", transform: "translateX(-32px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.85)" },
          to:   { opacity: "1", transform: "scale(1)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        gradientX: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%":     { backgroundPosition: "100% 50%" },
        },
        borderSpin: {
          "0%":   { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "400% 50%" },
        },
        radarPing: {
          "0%":   { transform: "scale(0.8)", opacity: "1" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        streakFire: {
          "0%,100%": { transform: "scaleY(1) rotate(-2deg)",  filter: "brightness(1)" },
          "50%":     { transform: "scaleY(1.15) rotate(2deg)", filter: "brightness(1.3)" },
        },
        progressFill: {
          from: { width: "0%" },
          to:   { width: "var(--progress-width)" },
        },
        cardEnter: {
          from: { opacity: "0", transform: "translateY(24px) scale(0.97)" },
          to:   { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        glowPulse: {
          "0%,100%": { opacity: "0.5", transform: "scale(1)" },
          "50%":     { opacity: "1",   transform: "scale(1.08)" },
        },
        orbDrift: {
          "0%":   { transform: "translate(0px, 0px) scale(1)" },
          "25%":  { transform: "translate(30px, -20px) scale(1.05)" },
          "50%":  { transform: "translate(-20px, 30px) scale(0.95)" },
          "75%":  { transform: "translate(20px, 10px) scale(1.02)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        gridMove: {
          "0%":   { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "32px 32px" },
        },
        underlineGrow: {
          from: { width: "0%" },
          to:   { width: "100%" },
        },
        bounceSoft: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(-8px)" },
        },
        rotate3d: {
          "0%,100%": { transform: "perspective(600px) rotateY(0deg) rotateX(0deg)" },
          "25%":     { transform: "perspective(600px) rotateY(5deg) rotateX(2deg)" },
          "75%":     { transform: "perspective(600px) rotateY(-5deg) rotateX(-2deg)" },
        },
        blink: {
          "50%": { borderColor: "transparent" },
        },
        countUp: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      transitionTimingFunction: {
        "bounce-out": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth":     "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
