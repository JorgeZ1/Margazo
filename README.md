# Marganzo Restaurante

Sitio web estático del restaurante **Marganzo**, ícono de la cocina tradicional campechana en el Centro Histórico de San Francisco de Campeche.

## Stack

- **Astro 4+** con TypeScript
- **Tailwind CSS** (paleta colonial campechana personalizada)
- **Google Fonts**: Cormorant Garamond (títulos) + Inter (cuerpo)
- **Lucide** para iconos
- **astro:assets** + `sharp` para optimización de imágenes
- Despliegue: **Cloudflare Pages**

## Estructura

```
src/
  ├── components/   # Header, Hero, Historia, Platillos, Bebidas, Galeria, Eventos, Visitanos, Footer, WhatsAppFloat
  ├── i18n/         # Diccionarios es/en y datos de contacto centralizados
  ├── layouts/      # Layout.astro (SEO, Open Graph, schema.org Restaurant, fuentes)
  ├── pages/        # index.astro (página principal en español)
  └── styles/       # global.css (Tailwind + utilidades)
public/
  └── images/       # Fotos (foto-00 a foto-25) y logo.jpg — reemplazables
```

## Comandos

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor local en http://localhost:4321
npm run build      # Build estático en dist/
npm run preview    # Vista previa del build
```

## Reemplazar imágenes

Las fotos viven en `public/images/`. En cada componente hay comentarios `📷 REEMPLAZAR` indicando qué tipo de foto corresponde a cada espacio (platillo, fachada, salón, bebidas, etc.). Basta con sustituir el archivo manteniendo el mismo nombre, o cambiar la ruta en el `src` correspondiente.

## Datos de contacto

Todo el contacto (teléfono, WhatsApp, dirección, redes, coordenadas) está centralizado en [`src/i18n/index.ts`](src/i18n/index.ts) en el objeto `contacto`. Editarlo ahí actualiza:

- Header, Footer y botón flotante
- Sección "Visítanos"
- Schema.org JSON-LD del Layout
- Enlaces de reserva por WhatsApp

## i18n

La estructura está preparada para español e inglés (`src/i18n/es.json`, `src/i18n/en.json`). Por ahora sólo está activo español. Para activar inglés:

1. Completa `en.json` con todas las claves.
2. Crea `src/pages/en/index.astro` reusando los componentes con `locale="en"`.

## Despliegue en Cloudflare Pages

1. Conecta el repositorio a Cloudflare Pages.
2. Build command: `npm run build`
3. Output directory: `dist`
4. El adaptador `@astrojs/cloudflare` ya está configurado en `astro.config.mjs`.

## Performance

- Imágenes con `loading="lazy"` y `decoding="async"` por defecto.
- Hero con `fetchpriority="high"` para LCP rápido.
- Tailwind purga clases no usadas en producción.
- HTML comprimido (`compressHTML: true`).
- Google Fonts con `preconnect` y `preload`.

Objetivo: **PageSpeed 95+ en móvil**.
