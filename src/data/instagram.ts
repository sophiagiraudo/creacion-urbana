import type { MediaAsset } from "@/lib/media";

/**
 * Galería de Instagram — fase 1 estática.
 * Hoy muestra renders ilustrativos como contenido provisorio, enlazados al perfil.
 * Reemplazar por imágenes propias de las publicaciones reales (public/instagram/) con su permalink.
 *
 * Fase futura: Instagram API oficial de Meta consultada desde el servidor
 * (route handler o función de servidor), con token en variable de entorno privada
 * (nunca NEXT_PUBLIC_*), permisos vigentes y caché (revalidate). Sin scraping.
 */

export type InstagramMediaType = "imagen" | "carrusel" | "video";

export interface InstagramItem {
  id: string;
  image: MediaAsset;
  /** URL de la publicación real; null si no se conoce (se enlaza al perfil). */
  permalink: string | null;
  type: InstagramMediaType;
  approved: boolean;
}

const R = "/renders-por-validar";
const placeholder = (id: string, file: string, size: number, alt: string): InstagramItem => ({
  id,
  image: { src: `${R}/${file}`, width: size, height: size, alt, status: "render-pendiente" },
  permalink: null,
  type: "imagen",
  approved: true,
});

export const instagramItems: InstagramItem[] = [
  placeholder("ig-1", "ig-vidriera.webp", 520, "Render de vidriera de local comercial iluminada."),
  placeholder("ig-2", "ig-escalera.webp", 312, "Render de escalera exterior con luz en cada peldaño."),
  placeholder("ig-3", "ig-viviendas.webp", 380, "Render de vivienda contemporánea con revestimiento de madera."),
  placeholder("ig-4", "ig-patio.webp", 246, "Render de patio interior con olivo y canteros iluminados."),
  placeholder("ig-5", "ig-interior-oficina.webp", 212, "Render de interior de oficina con mesa de madera."),
  placeholder("ig-6", "ig-acceso.webp", 288, "Render de pasaje cubierto con iluminación baja."),
];

export const publishedInstagramItems = instagramItems.filter((i) => i.approved).slice(0, 6);
