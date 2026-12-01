/**
 * Loader de imágenes para el export estático (GitHub Pages), referenciado desde next.config.ts.
 * No hay optimizador en el servidor, así que se sirve el archivo tal cual, con el basePath delante.
 * Los WebP ya vienen optimizados (npm run images). El parámetro `w` solo diferencia las variantes del srcset.
 */
import { withBasePath } from "./base-path";

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${withBasePath(src)}?w=${width}`;
}
