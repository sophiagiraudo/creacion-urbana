/**
 * Modelo de recursos visuales y reglas de aprobación.
 * Ningún render se considera aprobado hasta confirmación explícita del cliente.
 */

export type MediaStatus =
  /** Render o lámina conceptual sin confirmación de versión final. */
  | "render-pendiente"
  /** Render aprobado explícitamente para publicación (sigue siendo render, no foto). */
  | "render-aprobado"
  /** Fotografía real verificada y autorizada. */
  | "foto-aprobada";

export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  /** Texto alternativo descriptivo, en español. */
  alt: string;
  status: MediaStatus;
  /** Archivo original del que se obtuvo el recorte (trazabilidad). */
  source?: string;
}

/**
 * En desarrollo se muestran los renders pendientes con rótulo visible.
 * En producción quedan excluidos salvo que se active NEXT_PUBLIC_SHOW_PENDING_RENDERS=true para revisión interna.
 */
export const showPendingRenders =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PENDING_RENDERS === "true";

export function isPublishable(asset: MediaAsset): boolean {
  return asset.status !== "render-pendiente" || showPendingRenders;
}

export function isRender(asset: MediaAsset): boolean {
  return asset.status !== "foto-aprobada";
}

const R = "/renders-por-validar";

const render = (file: string, width: number, height: number, alt: string, source: string): MediaAsset => ({
  src: `${R}/${file}`,
  width,
  height,
  alt,
  status: "render-pendiente",
  source,
});

const ANOCHECER = "Fachada urbana elegante al anochecer.png";
const ATARDECER = "Fachada moderna Creación Urbana al atardecer.png";
const ARCOS = "Fachada Urbana con Arcos Iluminados.png";
const TABLERO = "Tablero Arquitectónico Creación Urbana.png";

/**
 * Recortes generados con `npm run images` (sin carteles, logos no oficiales ni textos de lámina).
 * Regla de nitidez: no mostrar una imagen más ancha que su ancho real en píxeles.
 */
export const media = {
  // Alta resolución (aptas para tamaños grandes)
  heroFachada: render("hero-fachada-arcos.webp", 692, 1004, "Render de fachada comercial de dos plantas con arcos iluminados, balcón con vegetación y escalera lateral al anochecer.", ANOCHECER),
  anochecerIzquierda: render("anochecer-izquierda.webp", 640, 1004, "Render de fachada con arcos iluminados, pasaje cubierto y vidriera en arco al anochecer.", ANOCHECER),
  atardecerFrente: render("atardecer-frente.webp", 1050, 1019, "Render de edificio comercial con gran arco vidriado en planta alta y local en planta baja al atardecer.", ATARDECER),
  atardecerVertical: render("atardecer-vertical.webp", 760, 1019, "Render de fachada con arco vidriado, oficinas en planta alta y local comercial iluminado.", ATARDECER),
  arcosBalcon: render("arcos-balcon.webp", 560, 440, "Render de balcón con arco iluminado, plantas colgantes y oficina interior.", ARCOS),
  arcosAcceso: render("arcos-acceso.webp", 560, 799, "Render de pasaje de acceso cubierto con luces bajas, macetas y vidriera en arco.", ARCOS),
  comercialPlantaBaja: render("comercial-planta-baja.webp", 1312, 639, "Render de planta baja comercial con frente vidriado, pasaje vehicular lateral y escalera iluminada hacia las oficinas.", ATARDECER),
  comercialArcos: render("comercial-arcos.webp", 1312, 470, "Render de local comercial con gran vidriera en arco, macetas con olivos y escalera exterior.", ARCOS),
  // Láminas (resolución media: usar a tamaño mediano o chico)
  viviendasA: render("viviendas-esquina-a.webp", 652, 400, "Render de dos viviendas contemporáneas en esquina, con volúmenes blancos y grises, revestimiento de madera y arbolado en la vereda.", "Dos casas en esquina_ diseño y armonía.png"),
  viviendasB: render("viviendas-esquina-b.webp", 658, 285, "Render de vista lateral de las viviendas en esquina, con ingresos numerados y jardín al frente.", "Dos casas modernas en esquina.png"),
  comercialPatio: render("comercial-patio-oficinas.webp", 470, 246, "Render de patio interior con olivo, canteros iluminados y oficinas con aberturas en arco.", TABLERO),
  comercialEstacionamiento: render("comercial-estacionamiento.webp", 504, 254, "Render de estacionamiento descubierto al fondo del lote, rodeado de vegetación.", TABLERO),
  detalleEscalera: render("detalle-escalera.webp", 312, 440, "Detalle de render: escalera exterior con luz rasante en cada peldaño y olivo en maceta.", ARCOS),
} as const satisfies Record<string, MediaAsset>;

export const ogImage = {
  src: `${R}/og-render.jpg`,
  width: 1200,
  height: 630,
  alt: "Render ilustrativo de fachada comercial al anochecer. Propuesta conceptual de Creación Urbana.",
} as const;
