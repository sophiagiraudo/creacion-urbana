import type { MediaAsset } from "@/types";
import { showPendingRenders } from "@/config/env";

/** Reglas de publicación: un render pendiente solo se muestra si el entorno lo permite. */
export function isPublishable(asset: MediaAsset): boolean {
  return asset.status !== "render-pendiente" || showPendingRenders;
}

