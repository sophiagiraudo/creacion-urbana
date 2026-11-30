import { media, type MediaAsset } from "@/lib/media";

export interface Service {
  number: string;
  title: string;
  description: string;
  image: MediaAsset;
}

export const services: Service[] = [
  {
    number: "01",
    title: "Desarrollos propios",
    description: "Identificamos oportunidades y desarrollamos propiedades con una visión integral.",
    image: media.viviendasA,
  },
  {
    number: "02",
    title: "Remodelaciones integrales",
    description: "Transformamos tu propiedad gestionando cada etapa del proceso.",
    // Imagen casi cuadrada: recorta bien en 4:3 (escritorio y desplegable móvil). La vertical anterior quedaba muy cortada.
    image: media.atardecerFrente,
  },
  {
    number: "03",
    title: "Asesoramiento inmobiliario y flipping",
    description: "Te acompañamos a identificar y transformar propiedades para habitar o revender.",
    image: media.arcosBalcon,
  },
];

/**
 * Pares antes/después. Solo fotos reales del mismo lugar y ángulo, con `verified: true`.
 * Cargar las fotos en public/fotos-reales/antes-despues/ (ver docs/pendientes.md).
 *
 * Ejemplo:
 * {
 *   id: "casa-ejemplo-fachada",
 *   title: "Fachada",
 *   place: "Santa Rosa, La Pampa",
 *   description: "Recuperamos la fachada original y sumamos aberturas nuevas.",
 *   before: { src: "/fotos-reales/antes-despues/casa-ejemplo-antes.webp", width: 1600, height: 1067, alt: "…", status: "foto-aprobada" },
 *   after:  { src: "/fotos-reales/antes-despues/casa-ejemplo-despues.webp", width: 1600, height: 1067, alt: "…", status: "foto-aprobada" },
 *   verified: true,
 * }
 */
export interface Transformation {
  id: string;
  title: string;
  place?: string;
  description?: string;
  before: MediaAsset;
  after: MediaAsset;
  verified: boolean;
}

export const transformations: Transformation[] = [
  {
    id: "fachada",
    title: "Fachada",
    description:
      "Fachada: revoques recuperados, carpinterías nuevas, iluminación exterior y canteros integrados al acceso. El después muestra la propuesta ambientada sobre la foto real.",
    before: {
      src: "/fotos-reales/antes-despues/fachada-antes.webp",
      width: 1536,
      height: 1024,
      alt: "Fachada de una casa de una planta con pintura descascarada, persiana de enrollar con reja, puerta blanca gastada, portón de garaje oxidado y muro bajo de ladrillo, bajo un árbol en la vereda.",
      status: "foto-aprobada",
      source: "assets/fotos-reales/antes-despues/fachada-antes.jpg",
    },
    after: {
      src: "/fotos-reales/antes-despues/fachada-despues.webp",
      width: 1536,
      height: 1024,
      alt: "La misma fachada renovada: paredes en tono arena, ventanal con carpintería negra, acceso en arco con puerta de madera, macetas con olivos, canteros con flores blancas, apliques de luz cálida y portón de garaje negro.",
      status: "render-aprobado",
      source: "assets/fotos-reales/antes-despues/fachada-despues.jpg",
    },
    verified: true,
  },
];

/** El "antes" debe ser una foto real; el "después" puede ser foto o ambientación aprobada (se rotula). */
export const publishedTransformations = transformations.filter(
  (t) => t.verified && t.before.status === "foto-aprobada" && t.after.status !== "render-pendiente",
);

export const contactReasons = [
  "Desarrollos propios",
  "Remodelación integral",
  "Asesoramiento inmobiliario y flipping",
  "Oportunidades de inversión",
  "Otro motivo",
] as const;
