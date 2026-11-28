/**
 * Loader de imágenes para el export estático (GitHub Pages): no hay optimizador en el servidor,
 * así que se sirve el archivo tal cual, con el basePath delante. Los WebP ya vienen optimizados
 * (npm run images). El parámetro `w` solo diferencia las variantes del srcset.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (/^https?:\/\//.test(src)) return src;
  return `${base}${src}?w=${width}`;
}

/** Antepone el basePath a rutas de /public usadas fuera de next/image (p. ej. <video>). */
export function withBasePath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
