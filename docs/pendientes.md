# Pendientes antes de publicar

## Material del cliente

- [ ] **Fotos de antes y después** (prioridad).
  - Pares de fotos reales del mismo lugar, tomadas desde el mismo ángulo y encuadre.
  - Cargarlas en `public/fotos-reales/antes-despues/` y agregarlas a `transformations` en `src/data/transformations.ts`. El archivo tiene un ejemplo comentado.
  - El comparador se activa solo; con varios pares aparecen pestañas.
- [ ] **Aprobar renders.**
  - Al aprobar, cambiar `status` a `"render-aprobado"` en `src/data/media.ts`.
  - Si alguno no se aprueba, borrarlo de `public/renders-por-validar/`: esa carpeta se despliega aunque no se muestre.
- [ ] **Renders en mayor resolución**, sobre todo las láminas de *Viviendas en esquina*. Hoy los recortes miden unos 650px de ancho y se muestran chicos para que no se pixelen.
- [ ] **Fotografías reales** de obras y del equipo → `public/fotos-reales/`.
- [ ] **Logo:** validar la versión vectorizada (`public/brand/`). Si existe un archivo vectorial oficial (AI, SVG o PDF), reemplazar `assets/marca/logo-creacion-urbana.png` y correr `npm run logo`, o cargar los SVG directamente.

## Datos y verificaciones

- [ ] **Instagram.**
  - Instagram confirmado: `https://www.instagram.com/creacionurbanasr/` (28/11/2026).
  - Pedir a la clienta el texto de Misión, Visión, Valores y ¿Quiénes somos? (están en historias destacadas de Instagram, que requieren sesión).
  - Video para Proyectos: `RenderImage` acepta `video="/ruta.mp4"` (mp4/webm corto, sin audio). Hoy las imágenes principales usan `moving` (paneo lento).
  - Reemplazar los renders provisorios de la grilla por imágenes de publicaciones reales, con su `permalink`, en `src/data/instagram.ts`.
  - A futuro: API oficial de Meta desde el servidor.
- [ ] **Contactos reales** (WhatsApp, correo, dirección) en `src/config/site.ts`, con `verified: true`.
- [ ] **Backend del formulario:** conectar un servicio real y cambiar `contactFormEnabled` a `true`.
- [ ] **Dominio:** definir `NEXT_PUBLIC_SITE_URL` para tener canonical y Open Graph absolutas.
- [ ] **Proyectos:** confirmar imágenes y estado de Casa Córdoba, Casa Tordo, Casa San Jorge y Palacios Houses (`publish: false` en `src/data/projects.ts`).

## Próximas páginas

- [ ] Nosotros · Proyectos (listado + ficha) · Servicios · Inversiones · Contacto. Ver "Cómo sumar una página interna" en el README.
