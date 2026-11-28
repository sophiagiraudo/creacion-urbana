# Creación Urbana — Sitio web

Sitio institucional de **Creación Urbana**, desarrolladora inmobiliaria de Santa Rosa, La Pampa (Argentina).
Dirección de arte, UX/UI y desarrollo frontend.

> Estado: **en desarrollo**. Está lista la página de **Inicio**; la estructura está preparada para sumar las páginas internas (Nosotros, Proyectos, Servicios, Inversiones, Contacto).
> Las imágenes son renders conceptuales pendientes de aprobación del cliente: no son fotografías ni obras ejecutadas.

## Stack

- **Next.js 16** (App Router) + **TypeScript** estricto
- **Tailwind CSS 4** con tokens de diseño propios
- **Motion** (`motion/react`) para microinteracciones
- **GSAP + ScrollTrigger** para la secuencia horizontal de proyectos
- **Lenis** para scroll suave (desactivado con `prefers-reduced-motion` y en pantallas táctiles)
- `next/image` (AVIF/WebP), `next/font` (Cormorant Garamond + Manrope) y `next/link`
- **sharp** + **potrace** para optimizar imágenes y vectorizar el logo

## Puntos destacados

- **Intro de marca:** el isotipo se dibuja línea por línea y la página se abre.
  - Hecha en CSS puro: termina aunque falle el JS.
  - Se muestra una vez por sesión y se omite con movimiento reducido.
- **Logo oficial en SVG:** `assets/marca/logo-creacion-urbana-oficial.svg`, separado en isotipo, nombre y bajada (`src/components/brand/logo-official.ts`). Sus letras están vectorizadas desde píxeles: usarlo a tamaño chico/mediano (a gran tamaño se ven escalonadas). El isotipo en trazos de `logo-paths.ts` solo se usa para animar el loader.
- **Dirección de arte (refs. Aureli y Congenia):** monocromo cálido, hairlines, tipografía grande y aire. Un solo acento (celeste oscuro) en los números `[01]` de los rótulos. Una sola sección oscura (Nosotros), una lámina beige (Diferencial, con un plano tenue) y footer azul noche.
- **Antes y después:** comparador accesible que se arrastra o se usa con teclado, y admite varias transformaciones.
- **Contenido honesto por diseño:** cada imagen tiene un estado de aprobación. Los renders llevan rótulo y en producción se excluyen hasta aprobarse.
- **Nitidez de imágenes:** ninguna imagen se muestra más ancha que su resolución real (`RenderImage native`).
- **Accesibilidad:**
  - Un solo H1, foco visible, enlace "Saltar al contenido".
  - Menú móvil con trampa de foco y cierre con Escape.
  - Formulario con resumen de errores.
  - Contraste WCAG AA verificado y soporte de `prefers-reduced-motion`.
  - Los enlaces a secciones mueven el foco a la sección.
- **Responsive:** probado a 320, 375, 768, 1024 y 1440px, sin desbordes horizontales.

## Cómo correrlo

Requisito: Node.js 20 o superior (`.nvmrc` → 24).

```bash
npm install
npm run dev         # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Desarrollo. Muestra los renders pendientes con rótulo. |
| `npm run build` / `npm start` | Build y servidor de producción. Los renders no aprobados se reemplazan por un bloque "pendiente de aprobación". |
| `npm run lint` · `npm run typecheck` | ESLint y TypeScript. |
| `npm run images` | Regenera los recortes WebP desde `assets/renders-por-validar/`. |
| `npm run logo` | (Obsoleto) Regenera el isotipo en trazos del loader. **Pisa `public/brand/`**: no usar salvo para el loader. |

Variables de entorno: ver [`.env.example`](.env.example).

## Estructura

```
src/
├── app/                      rutas (App Router)
│   ├── layout.tsx            layout común: loader, header, footer, metadata, fuentes
│   ├── page.tsx              Inicio
│   ├── icon.svg              favicon (isotipo)
│   └── globals.css           tokens de diseño, tipografía, animaciones
├── components/
│   ├── brand/                Logo (Iso, Wordmark, LogoHorizontal, LogoStacked) + paths generados
│   ├── layout/               Header, Footer, SiteLoader, SmoothScroll, Providers  ← compartidos por todas las páginas
│   ├── home/                 secciones del Inicio
│   └── ui/                   piezas reutilizables (RenderImage, BeforeAfter, ArrowLink, SectionLabel, Reveal…)
├── config/site.ts            marca, navegación, canales de contacto
├── data/                     proyectos, servicios, antes/después, Instagram (tipados, listos para CMS)
└── lib/                      media (estados de aprobación) y scroll
public/
├── brand/                    logo.svg, logo-horizontal.svg, iso.svg
├── renders-por-validar/      recortes optimizados (generados)
└── fotos-reales/ · instagram/   carpetas reservadas
assets/                       material original del cliente (renders, marca, pendientes)
scripts/                      optimize-images.mjs, trace-logo.mjs
docs/                         brief, decisiones, pendientes, inventario, referencias
```

### Cómo sumar una página interna

1. Crear `src/app/<ruta>/page.tsx`. El header, el footer y el loader se heredan del layout raíz.
2. Crear sus secciones en `src/components/<ruta>/`.
3. En `src/config/site.ts`, cambiar el `href` del ítem de navegación (`"/#proyectos"` → `"/proyectos"`).
4. Exportar `metadata` con `title` (se completa como `Título | Creación Urbana`).

## Documentación

- [Brief original](docs/brief.md)
- [Decisiones de diseño y desarrollo](docs/decisiones.md)
- [Pendientes antes de publicar](docs/pendientes.md)

## Créditos y derechos

- Diseño y desarrollo: [tu nombre] — [link a tu portfolio].
- El logo, los renders y las piezas de marca pertenecen a **Creación Urbana** y se incluyen solo como material de trabajo. No deben reutilizarse.
- `docs/referencias/aureli.jpeg` es una referencia visual de terceros. Se usó solo para estudiar composición.
