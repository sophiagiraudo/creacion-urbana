import Image from "next/image";
import type { MediaAsset } from "@/types";
import { isPublishable } from "@/lib/media";
import { withBasePath } from "@/lib/base-path";

interface RenderImageProps {
  asset: MediaAsset;
  sizes: string;
  /** Pie de foto opcional (nombre del proyecto), debajo de la imagen. */
  caption?: string;
  priority?: boolean;
  className?: string;
  /** Proporción forzada (ancho/alto). Si no se pasa, usa la del recurso. */
  ratio?: number;
  /**
   * Evita que la imagen se muestre más ancha que su tamaño real (no se pixela).
   * Con recortes, se limita al ancho efectivo del recorte según la proporción.
   */
  native?: boolean;
  /** Imagen "viva": paneo y zoom lentos en loop (se ve como un video corto). */
  moving?: boolean;
  /** Video corto (mp4/webm, sin audio) que reemplaza a la imagen; la imagen queda como póster. */
  video?: string;
  /** Etiqueta translúcida sobre la imagen (p. ej. tipo y ubicación del proyecto). */
  badge?: string | null;
}

/**
 * Imagen con dimensiones reservadas y exclusión automática de recursos no aprobados en producción.
 */
export function RenderImage({
  asset,
  sizes,
  caption,
  priority = false,
  className = "",
  ratio,
  native = false,
  moving = false,
  video,
  badge,
}: RenderImageProps) {
  const aspect = ratio ?? asset.width / asset.height;
  const effectiveWidth = Math.min(asset.width, Math.round(asset.height * aspect));
  const figureStyle: React.CSSProperties = native ? { maxWidth: effectiveWidth } : {};

  if (!isPublishable(asset)) {
    return (
      <div
        className={`relative flex w-full items-end bg-stone ${className}`}
        style={{ aspectRatio: aspect, ...figureStyle }}
        role="img"
        aria-label="Imagen pendiente de aprobación"
      >
        <span className="type-eyebrow m-4 text-muted">Imagen pendiente de aprobación</span>
      </div>
    );
  }

  return (
    <figure className={`w-full ${className}`} style={figureStyle}>
      <div
        className={`relative w-full overflow-hidden bg-stone ${moving && !video ? "ken-burns" : "img-zoom"}`}
        style={{ aspectRatio: aspect }}
      >
        {video ? (
          <video
            src={withBasePath(video)}
            poster={withBasePath(asset.src)}
            aria-label={asset.alt}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <Image src={asset.src} alt={asset.alt} fill sizes={sizes} priority={priority} className="object-cover" />
        )}
        {badge ? (
          <span className="type-eyebrow absolute bottom-4 left-4 z-10 rounded-full bg-stone/70 px-4 py-2 text-night backdrop-blur-md">
            {badge}
          </span>
        ) : null}
      </div>
      {caption ? <figcaption className="type-eyebrow mt-3 text-muted">{caption}</figcaption> : null}
    </figure>
  );
}
