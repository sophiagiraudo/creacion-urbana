# Traspaso: ajustes de mobile (pendiente)

Nota para retomar el trabajo en una conversación nueva. Fecha: 2026-11-28.

## Estado del proyecto

- Sitio Next.js 16 (leer `AGENTS.md`: la documentación está en `node_modules/next/dist/docs/`).
- Publicado en GitHub Pages: https://sophiagiraudo.github.io/creacion-urbana/
  - Repo público `sophiagiraudo/creacion-urbana`. Cada push a `main` publica solo (`.github/workflows/pages.yml`, ~2 min).
  - El remote usa `https://sophiagiraudo@github.com/...` porque el Git de la compu tiene guardada también otra cuenta.
  - El build de Pages muestra los renders pendientes (`NEXT_PUBLIC_SHOW_PENDING_RENDERS=true`) (decidido en la conversación).
- Desarrollo: `npx next dev -p 3124`. Chequeos: `npx tsc --noEmit` y `npx eslint src`. No hay Prettier en el proyecto.
- Logo: `scripts/logo-from-pdf.py` genera `src/components/brand/generated/logo-official.ts` desde `assets/marca/logo-creacion-urbana-vector.pdf`.
- El formulario de contacto todavía no envía datos (se sacó el aviso a pedido).

## Pedidos para mobile (revisar a 390 px de ancho)

1. **Menú mobile:** al intentar abrirlo "no funciona, funciona raro". Revisar `src/components/layout/Header.tsx` (apertura, scroll lock con Lenis, z-index, foco).
2. **Header:** "CREACIÓN URBANA" se corta en mobile. El logo ahora es vectorial (`LogoHorizontal` en `src/components/brand/Logo.tsx`: isotipo + `Wordmark` + `Tagline`, la bajada se oculta bajo `sm`). Ajustar tamaños o espacio con el botón "Menú".
3. **Espacios verticales demasiado altos:** por ejemplo, en el Hero, entre el título principal y la imagen. Revisar los paddings y gaps de todas las secciones en mobile.
4. **Proyectos:** en mobile queda "muy scrolleable". Agregar un slider o carrusel (en escritorio ya es una secuencia horizontal con GSAP en `ProjectsSequence.tsx`; en mobile hoy es una grilla vertical).
5. **Servicios:** también queda eterno. Presentarlos de otra forma en mobile (carrusel, acordeón, pestañas…).

## Preferencias de diseño (de las rondas anteriores)

- Estética minimalista y editorial, con algo de dinamismo, pero sin efectos recargados.
- Que no quede una palabra sola en una línea de los títulos.
- Botones: todos con el estilo de `ArrowLink`.
- Fondos intercalados (marfil / lámina beige / azul noche en Nosotros); Proyectos va en marfil.
- La parte en cursiva de los títulos va en azul petróleo (`.accent`).
