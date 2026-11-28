# Decisiones de diseño y desarrollo

## Dirección de arte

- **Referencia de composición:** `referencias/aureli.jpeg`. Se tomó el esquema del hero (título serif a la izquierda, imagen vertical grande a la derecha, detalle pequeño, texto breve con enlace subrayado) sin copiar marca ni fotografías.
- **Referencia de interacción:** entuitive.com.au. Solo se pudo leer el texto y la estructura del sitio, no sus animaciones; el movimiento es propio.

### Revisión 2: ajustes pedidos por el cliente

- **Más separación entre secciones:** cada sección tiene su propio fondo, alternando claros y oscuros. Se eliminó la transición de fondo compartida, que las hacía parecer una sola.

  | Sección | Fondo |
  |---|---|
  | Hero | marfil |
  | Nosotros | azul noche |
  | Proyectos | blanco |
  | Antes y después | piedra |
  | Servicios | azul noche |
  | Diferencial | celeste suave |
  | Inversiones | blanco |
  | Contacto | piedra |
  | Instagram | marfil |
  | Footer | azul noche, con franja celeste |

- **Títulos más chicos:** H1 `clamp(2.6rem, 5.4vw, 5.75rem)`; títulos de sección `clamp(2.125rem, 3.8vw, 4rem)`.
- **Menos negro:** títulos en azul noche `#1B2A33` y texto en gris azulado `#3E474D`. Las palabras destacadas van en cursiva celeste.
- **Más celeste, sin saturar:**
  - CTA "Conversemos" sobre celeste.
  - Líneas y números de sección, subrayados al hover, tirador del comparador.
  - Una sección de acento en celeste suave (`#E4F0F5`) y la franja superior del footer.

### Paleta (contrastes AA verificados)

| Token | Color | Uso |
|---|---|---|
| `ivory` | #FCFBF9 | Fondo marfil |
| `paper` | #FFFFFF | Fondo blanco |
| `stone` | #E9E7E3 | Fondo piedra |
| `night` | #1B2A33 | Títulos y secciones oscuras |
| `sky` | #80BBD4 | Celeste institucional: detalles, CTA, texto sobre `night` (7:1) |
| `sky-deep` | #2C6E8C | Celeste para texto sobre fondos claros (≥ 4.58:1) |
| `sky-soft` | #E4F0F5 | Fondo de sección de acento |
| `body` / `muted` / `fog` | #3E474D / #5C656B / #A9B7BF | Textos secundarios |

### Tipografía

Cormorant Garamond (títulos, con cursiva auténtica) y Manrope (navegación y cuerpo).

## Marca

- **Isotipo:** reconstruido como geometría de trazos (grosor ~33px sobre 1516px), medida sobre el PNG oficial. La diferencia con el original es mínima y permite:
  - nitidez a cualquier tamaño;
  - la animación de líneas del loader (`pathLength` + `stroke-dashoffset`);
  - el favicon (`src/app/icon.svg`).
- **Letras** ("CREACIÓN URBANA" y "CONSTRUCCIÓN & REMODELACIÓN"): vectorizadas con potrace desde el PNG oficial.
- **Versiones:**
  - horizontal (isotipo + nombre) en el header;
  - apilada completa en el footer;
  - isotipo como marca de agua en Nosotros.
- **Script:** `scripts/trace-logo.mjs` (`npm run logo`).

## Loader de marca

- El isotipo se dibuja en unos 1,1s: techo y marco, pared, casita. Después aparece el nombre y la página se abre con una cortina hacia arriba (≈2s en total).
- **CSS puro:** no depende de JS, no queda trabado y se omite con `prefers-reduced-motion`.
- **Una vez por sesión:** un script inline en `<head>` marca `data-intro="skip"` antes del primer pintado.
- **Sincronía con el hero:** sus animaciones usan `--intro` como demora, así arrancan cuando se abre la cortina.

## Imágenes

- Los renders originales no se modifican. `npm run images` genera recortes sin carteles, logos no oficiales ni textos de lámina.
- **Regla de nitidez:** ninguna imagen se muestra más ancha que su ancho real.
  - Las imágenes grandes salen de los renders de 1312px.
  - Los recortes de láminas (~200–650px) se usan chicos: grilla de Instagram, imágenes secundarias, o con `native`, que limita su ancho máximo.
- **Variantes agrupadas:**
  - *Viviendas en esquina*: 2 láminas.
  - *Desarrollo comercial y oficinas*: 6 renders.
  - Palacios Houses no se publica.

## Arquitectura para varias páginas

- `app/layout.tsx` contiene lo común: loader, header, `<main>`, footer y metadata con plantilla de título. Cada página nueva es una carpeta en `app/`.
- **Componentes:** `layout/` (compartidos), `home/` (secciones del Inicio), `ui/` (piezas), `brand/` (logo).
- **Navegación:** con `next/link` y rutas `/#seccion`, que funcionan desde cualquier página. Al crear las páginas internas se cambia el `href` en `config/site.ts`.
- **Anclas en la misma página:** un único manejador (`SmoothScroll`):
  - desplaza con Lenis o con scroll nativo;
  - toma la compensación del header del `scroll-margin-top` de cada sección (una sola fuente);
  - mueve el foco a la sección.

## Movimiento

| Elemento | Técnica |
|---|---|
| Loader e intro del hero | CSS keyframes |
| Entradas de sección | Motion `whileInView` (opacity + 16px) |
| Proyectos | GSAP ScrollTrigger con pin y scrub (≥1024px, sin reduced motion); si no, grilla |
| Servicios | Motion `AnimatePresence`: crossfade de imagen al hover y al foco |
| Scroll suave | Lenis sincronizado con `gsap.ticker` |

GSAP y Motion nunca animan la misma propiedad. Los triggers se limpian al desmontar.

## Contenido sin datos ficticios

- **Antes y después:** el comparador está listo y se activa con pares de fotos reales verificadas. Sin fotos, en producción se muestra solo el texto.
- **Instagram:** renders provisorios rotulados como tales, enlazados al perfil. Sin publicaciones ni métricas inventadas.
- **Formulario:** valida, pero avisa que el envío no está habilitado. No simula éxito.
