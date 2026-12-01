import { basePath } from "@/config/env";

/** Antepone el basePath a rutas de /public usadas fuera de next/image (p. ej. <video>). */
export function withBasePath(path: string) {
  return `${basePath}${path}`;
}
