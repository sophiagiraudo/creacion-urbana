import type { MediaAsset } from "./media";

// ---------- Proyectos ----------

export type ProjectStatus =
  /** Idea o propuesta sin confirmación de ejecución. */
  | "propuesta-conceptual"
  /** Estado aún no informado por el cliente. */
  | "sin-confirmar"
  | "en-desarrollo"
  | "finalizado";

export type ProjectKind = "residencial" | "comercial" | "mixto";

export interface Project {
  slug: string;
  title: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** Bajada corta visible (tipo y ubicación). */
  disclaimer: string | null;
  summary: string;
  /** Imágenes del proyecto. La primera es la principal. */
  images: MediaAsset[];
  publish: boolean;
  /** Notas internas: no se muestran en el sitio. */
  internalNotes?: string;
}

// ---------- Servicios ----------

export interface Service {
  number: string;
  title: string;
  description: string;
  image: MediaAsset;
}

// ---------- Antes y después ----------

export interface Transformation {
  id: string;
  title: string;
  place?: string;
  description?: string;
  before: MediaAsset;
  after: MediaAsset;
  verified: boolean;
}

// ---------- Instagram ----------

export type InstagramMediaType = "imagen" | "carrusel" | "video";

export interface InstagramItem {
  id: string;
  image: MediaAsset;
  /** URL de la publicación real; null si no se conoce (se enlaza al perfil). */
  permalink: string | null;
  type: InstagramMediaType;
  approved: boolean;
}
