/** @type {import('tailwindcss').Config} */
// Configuración de Tailwind para Marganzo Restaurante.
// Paleta de colores colonial campechana y tipografías Cormorant Garamond + Inter.
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Rojo Campeche colonial — usado en CTAs y acentos principales
        primary: {
          DEFAULT: "#B33A2A",
          50: "#FBEDEA",
          100: "#F4D2CC",
          200: "#E8A597",
          300: "#DB7864",
          400: "#CE5642",
          500: "#B33A2A",
          600: "#8F2E21",
          700: "#6B2319",
          800: "#481711",
          900: "#240C08",
        },
        // Crema hueso — fondo principal de todo el sitio
        background: {
          DEFAULT: "#F5EBD8",
          light: "#FAF4E8",
          dark: "#EADFC8",
        },
        // Negro carbón — texto principal
        foreground: {
          DEFAULT: "#1A1A1A",
          muted: "#4A4A4A",
        },
        // Amarillo ocre — molduras, líneas decorativas y acentos
        accent: {
          DEFAULT: "#D4A24C",
          50: "#FBF4E5",
          100: "#F5E4BF",
          200: "#EBC988",
          300: "#E0AE52",
          400: "#D4A24C",
          500: "#B68632",
          600: "#8C6726",
          700: "#62481B",
        },
        // Verde olivo profundo — secciones secundarias
        secondary: {
          DEFAULT: "#3F5B3A",
          light: "#56785010",
        },
        // Café tabaco — footer y fondos cálidos oscuros
        wood: {
          DEFAULT: "#5C3A21",
          light: "#7A4F2E",
          dark: "#3D2615",
        },
      },
      fontFamily: {
        // Cormorant Garamond para títulos (serif elegante colonial)
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        // Inter para cuerpo (sans-serif legible y moderna)
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.75rem, 3.5vw, 2.75rem)", { lineHeight: "1.15" }],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "fade-up": "fadeUp 0.9s ease-out forwards",
        "fade-in-slow": "fadeIn 1.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "gradient-overlay":
          "linear-gradient(180deg, rgba(26,26,26,0.25) 0%, rgba(26,26,26,0.55) 60%, rgba(26,26,26,0.75) 100%)",
        "gradient-wood":
          "linear-gradient(135deg, #5C3A21 0%, #3D2615 100%)",
      },
      boxShadow: {
        soft: "0 6px 24px -12px rgba(26,26,26,0.18)",
        frame: "inset 0 0 0 1px #D4A24C",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "2rem",
          lg: "3rem",
          xl: "4rem",
        },
      },
    },
  },
  plugins: [],
};
