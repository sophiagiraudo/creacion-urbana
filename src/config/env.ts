/**
 * Flags de entorno. Único lugar donde se lee `process.env` en el código de la app
 * (además de next.config.ts y config/site.ts para la URL pública).
 */

export const isDev = process.env.NODE_ENV !== "production";

/**
 * En desarrollo se muestran los renders pendientes con rótulo visible.
 * En producción quedan excluidos salvo que se active NEXT_PUBLIC_SHOW_PENDING_RENDERS=true para revisión interna.
 */
export const showPendingRenders = isDev || process.env.NEXT_PUBLIC_SHOW_PENDING_RENDERS === "true";

/** Subpath del despliegue (GitHub Pages). Lo define next.config.ts; vacío en desarrollo. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
