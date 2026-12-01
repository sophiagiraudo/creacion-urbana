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
- **Logo oficial en SVG:** `assets/marca/logo-creacion-urbana-oficial.svg`, separado en isotipo, nombre y bajada (`src/components/brand/generated/logo-official.ts`). Sus letras están vectorizadas desde píxeles: usarlo a tamaño chico/mediano (a gran tamaño se ven escalonadas). El isotipo en trazos de `generated/logo-strokes.ts` solo se usa para animar el loader.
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
| `npm run lint` · `npm run typecheck` · `npm run check` | ESLint, TypeScript, o ambos (lo mismo que corre la CI). |
| `npm run images` | Regenera los recortes WebP desde `assets/renders-por-validar/`. |
| `npm run logo` | (Obsoleto) Regenera el isotipo en trazos del loader. **Pisa `public/brand/`**: no usar salvo para el loader. |

Variables de entorno: ver [`.env.example`](.env.example).

## Arquitectura

El código se organiza por **responsabilidad**: rutas, secciones de cada página, componentes compartidos, contenido, tipos y lógica. Cada capa solo depende de las de abajo:

```
app  →  sections  →  components  →  data / lib / config  →  types
```

```
src/
├── app/                        rutas (App Router): solo composición, metadata y layout
│   ├── layout.tsx              layout común: loader, header, footer, metadata SEO
│   ├── page.tsx                Inicio: ensambla las secciones de sections/home
│   └── icon.svg                favicon
│
├── sections/                   bloques propios de cada página
│   └── home/                   una carpeta por sección del Inicio
│       ├── hero/ · about/ · projects/ · before-after/ · services/
│       ├── differential/ · investments/ · contact/ · instagram/
│       └── index.ts            exporta las secciones en el orden de la página
│
├── components/                 piezas compartidas, sin conocer ninguna página
│   ├── layout/                 Header, Footer, SiteLoader, WhatsAppFloat, SkipLink
│   ├── providers/              Providers y SmoothScroll (Lenis + GSAP ScrollTrigger)
│   ├── brand/                  Logo (Iso, LogoHorizontal, LogoStacked)
│   │   └── generated/          trazados SVG generados por scripts/ (no editar a mano)
│   ├── ui/                     ArrowLink, SectionLabel, Year
│   ├── media/                  RenderImage, ImageCycle, BeforeAfter
│   ├── motion/                 Reveal, Parallax, WipeWord, Marquee, RotatingBadge, LoadingLine
│   ├── illustrations/          Blueprint, PlanColumn (planos animados en SVG)
│   └── icons/                  Arrow, InstagramIcon, WhatsAppIcon
│
├── data/                       contenido tipado, listo para migrar a un CMS
│   ├── media.ts                catálogo de imágenes (con estado de aprobación)
│   ├── projects.ts · services.ts · transformations.ts · instagram.ts · contact.ts
│
├── types/                      modelo de dominio: MediaAsset, Project, Service, Transformation…
├── lib/                        lógica sin UI: reglas de publicación, basePath, image loader, scroll
├── config/
│   ├── site.ts                 marca, navegación y canales de contacto
│   └── env.ts                  flags de entorno (único lugar que lee process.env en la app)
└── styles/
    ├── globals.css             punto de entrada: importa el resto en orden de cascada
    ├── tokens.css              design tokens de Tailwind (@theme): color, tipografía, easing
    ├── base.css · components.css · animations.css
    ├── site-loader.css · projects.css    estilos específicos que no conviene expresar con utilidades
    ├── reduced-motion.css      prefers-reduced-motion (va último)
    └── fonts.ts                next/font: Newsreader, Manrope, Montserrat

public/                         archivos servidos tal cual (logos SVG, recortes WebP generados)
assets/                         material original del cliente: no se publica directo
scripts/                        optimize-images.mjs, trace-logo.mjs, logo-from-pdf.py
docs/                           brief, decisiones, pendientes, inventario, referencias
.github/workflows/              ci.yml (lint + tipos + build) y pages.yml (deploy)
```

**Convenciones**

- Alias `@/` → `src/`. Componentes en `PascalCase.tsx`; módulos de datos y utilidades en `kebab-case.ts`.
- `"use client"` solo en los componentes con estado, efectos o animaciones: el resto se renderiza en el servidor.
- El contenido que crece o se edita (proyectos, servicios, imágenes, canales de contacto) vive en `data/` y `config/`, tipado con `types/`; las secciones lo reciben y solo se ocupan de presentarlo. `data/` nunca importa componentes.
- Los archivos generados por scripts viven en carpetas `generated/` para distinguirlos del código escrito a mano.

### Cómo sumar una página interna

1. Crear `src/app/<ruta>/page.tsx`. El header, el footer y el loader se heredan del layout raíz.
2. Crear sus secciones en `src/sections/<ruta>/` (una carpeta por sección) y exportarlas desde su `index.ts`.
3. En `src/config/site.ts`, cambiar el `href` del ítem de navegación (`"/#proyectos"` → `"/proyectos"`).
4. Exportar `metadata` con `title` (se completa como `Título | Creación Urbana`).

## Documentación

- [Brief original](docs/brief.md)
- [Decisiones de diseño y desarrollo](docs/decisiones.md)
- [Pendientes antes de publicar](docs/pendientes.md)

## Créditos y derechos

- Diseño y desarrollo: **Sofia Giraudo** — [github.com/sophiagiraudo](https://github.com/sophiagiraudo).
- El logo, los renders y las piezas de marca pertenecen a **Creación Urbana** y se incluyen solo como material de trabajo. No deben reutilizarse.
- `docs/referencias/aureli.jpeg` es una referencia visual de terceros. Se usó solo para estudiar composición.
