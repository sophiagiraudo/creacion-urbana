"use client";

import type Lenis from "lenis";

/** Instancia única de Lenis (o null si está desactivado por reduced motion / touch). */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

