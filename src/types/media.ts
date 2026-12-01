/** Modelo de recursos visuales. Ningún render se considera aprobado sin confirmación explícita del cliente. */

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
