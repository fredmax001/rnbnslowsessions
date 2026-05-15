/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'blood-red': '#D21F1F',
        'crimson': '#990F02',
        'true-black': '#050505',
        'off-black': '#0F0F0F',
        'pure-white': '#F5F5F0',
        'warm-white': '#D8D2C8',
        'red-glow': '#FF2A2A',
        'vinyl-gray': '#2A2A2A',
        'film-sepia': '#4A3728',
        'gold-dust': '#C4A265',
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'great-vibes': ['Great Vibes', 'cursive'],
        'space-mono': ['Space Mono', 'monospace'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(to top, #050505 0%, #050505 30%, rgba(5,5,5,0.6) 60%, rgba(5,5,5,0.2) 100%)',
        'gradient-red-smoke': 'linear-gradient(135deg, #990F02 0%, #D21F1F 50%, #050505 100%)',
        'gradient-vinyl': 'radial-gradient(ellipse at center, #1A1A1A 0%, #050505 100%)',
        'gradient-warm-fade': 'linear-gradient(to bottom, #D8D2C8 0%, #F5F5F0 100%)',
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'red-glow': '0 0 20px rgba(210, 31, 31, 0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.4)',
      },
      transitionDuration: {
        '400': '400ms',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "film-grain": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -2%)" },
          "20%": { transform: "translate(2%, 1%)" },
          "30%": { transform: "translate(-1%, 2%)" },
          "40%": { transform: "translate(1%, -1%)" },
          "50%": { transform: "translate(-2%, 1%)" },
          "60%": { transform: "translate(2%, -2%)" },
          "70%": { transform: "translate(-1%, -1%)" },
          "80%": { transform: "translate(1%, 2%)" },
          "90%": { transform: "translate(-2%, -1%)" },
        },
        "scroll-pulse": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.8" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-5px)" },
        },
        "vhs-glitch": {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "film-grain": "film-grain 0.5s steps(5) infinite",
        "scroll-pulse": "scroll-pulse 2s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
        "vhs-glitch": "vhs-glitch 0.3s steps(3) infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
