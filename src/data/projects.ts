import { media, type MediaAsset } from "@/lib/media";

/**
 * Datos de proyectos, preparados para migrar a un CMS (cada campo mapea 1:1 a un modelo de contenido).
 * Reglas:
 * - Solo se publican proyectos con `publish: true` y al menos una imagen publicable.
 * - Variantes del mismo edificio se agrupan dentro de un único proyecto.
 * - No afirmar disponibilidad, dirección ni ejecución sin confirmación.
 */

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


export const projects: Project[] = [
  {
    slug: "viviendas-en-esquina",
    title: "Viviendas en esquina",
    kind: "residencial",
    status: "propuesta-conceptual",
    disclaimer: "Residencial · Santa Rosa",
    summary:
      "Dos viviendas independientes en un mismo lote de esquina, con ingresos separados, patio propio y una arquitectura de volúmenes simples.",
    images: [media.viviendasA, media.viviendasB],
    publish: true,
    internalNotes:
      "Agrupa las dos láminas 'Dos casas en esquina'. No publicar calles, medidas ni superficies hasta confirmar.",
  },
  {
    slug: "desarrollo-comercial-y-oficinas",
    title: "Paseo Los Arcos",
    kind: "comercial",
    status: "propuesta-conceptual",
    disclaimer: "Locales y oficinas · Santa Rosa",
    summary:
      "Local comercial en planta baja y oficinas, con accesos independientes, patios verdes y un lenguaje de arcos y luz cálida.",
    images: [
      media.comercialPlantaBaja,
      media.comercialPatio,
      media.comercialArcos,
      media.comercialEstacionamiento,
    ],
    publish: true,
    internalNotes:
      "Agrupa seis renders comerciales (alternativas del mismo concepto). Recortes sin cartelería con logos no oficiales.",
  },
  // Preparados para cuando existan imágenes y estados confirmados. No se publican.
  {
    slug: "casa-cordoba",
    title: "Casa Córdoba",
    kind: "residencial",
    status: "sin-confirmar",
    disclaimer: null,
    summary: "",
    images: [],
    publish: false,
  },
  {
    slug: "casa-tordo",
    title: "Casa Tordo",
    kind: "residencial",
    status: "sin-confirmar",
    disclaimer: null,
    summary: "",
    images: [],
    publish: false,
  },
  {
    slug: "casa-san-jorge",
    title: "Casa San Jorge",
    kind: "residencial",
    status: "sin-confirmar",
    disclaimer: null,
    summary: "",
    images: [],
    publish: false,
  },
  {
    slug: "palacios-houses",
    title: "Palacios Houses",
    kind: "residencial",
    status: "sin-confirmar",
    disclaimer: null,
    summary: "",
    images: [],
    publish: false,
    internalNotes:
      "Existe la lámina 'Edificio 8 departamentos' en assets/renders-por-validar; no se usa hasta confirmar versión, estado y datos.",
  },
];

export const featuredProjects = projects.filter((p) => p.publish && p.images.length > 0);
