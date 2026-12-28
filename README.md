# Andrea's Pizza & Pasta

Sitio web oficial informativo de Andrea's Pizza & Pasta. Proyecto estático (SSG) con Astro, TypeScript estricto y Tailwind CSS.

Esta fase cubre únicamente la base técnica. El diseño visual definitivo se implementará después.

## Requisitos

- Node.js 22.23.4 o superior (versiones impares de Node no son compatibles con Astro 7)
- npm

## Instalación

```bash
cd AndreasPizzaWEB
npm install
```

Copia las variables de entorno de ejemplo si las vas a usar:

```bash
cp .env.example .env
```

No definas un dominio, teléfono, dirección ni otros datos comerciales hasta que existan valores reales.

## Comandos

```bash
npm run dev      # servidor de desarrollo (http://localhost:4321)
npm run check    # comprobación de TypeScript y Astro
npm run build    # build de producción en dist/
npm run preview  # previsualiza el build estático
```

## Rutas provisionales

- `/`
- `/menu`
- `/promociones`
- `/galeria`
- `/nosotros`
- `/contacto`
- `/robots.txt`

Las páginas provisionales envían `noindex, nofollow`. El sitemap XML solo se genera cuando existen `PUBLIC_SITE_URL` y `PUBLIC_INDEXING_ENABLED=true`.

## Indexación

Mientras el contenido no sea definitivo:

1. Deja `PUBLIC_INDEXING_ENABLED=false`.
2. No definas un dominio inventado en `PUBLIC_SITE_URL`.

Cuando el contenido esté listo:

1. Configura `PUBLIC_SITE_URL` con el dominio canónico real, sin barra final.
2. Cambia `PUBLIC_INDEXING_ENABLED` a `true`.
3. Añade `PUBLIC_GOOGLE_SITE_VERIFICATION` si Google Search Console lo proporciona.

## Estructura

```text
public/                 # recursos estáticos
src/assets/             # imágenes procesadas por Astro
src/components/         # layout, UI, secciones y SEO
src/config/             # configuración central del sitio
src/data/               # contenidos y copy
src/layouts/            # layout principal
src/pages/              # rutas
src/styles/             # tokens, fuentes y estilos globales
src/types/              # tipos TypeScript
src/utils/              # utilidades de URL y SEO
```

## Notas técnicas

- Iconografía: `@lucide/astro` (sin React).
- Fuentes: Playfair Display, DM Sans y Great Vibes en WOFF2 local mediante Fontsource (subconjuntos latin y latin-ext).
- Imágenes: usar el componente `Image` de Astro en fases posteriores para WebP/AVIF, dimensiones y lazy loading.
- No hay carrito, pedidos, autenticación, pagos ni backend.
