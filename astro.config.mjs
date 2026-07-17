// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// Configuración de Astro para Marganzo Restaurante.
// - Sitio estático (output: "static") — se despliega directo a Cloudflare Pages
//   apuntando al directorio `dist/`. No se requiere adaptador para Pages estáticas.
// - i18n: preparado para español e inglés, pero solo español está activo.
// - Imágenes: optimización con sharp vía astro:assets.
export default defineConfig({
  site: "https://marganzo.com",
  output: "static",
  integrations: [tailwind({ applyBaseStyles: false })],
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  image: {
    service: { entrypoint: "astro/assets/services/sharp" },
  },
  build: {
    inlineStylesheets: "auto",
  },
  compressHTML: true,
});
