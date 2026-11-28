"use client";

import { motion, useReducedMotion } from "motion/react";

/** Línea que se carga de izquierda a derecha al entrar en pantalla (como una barra de progreso). */
export function LoadingLine({ delay = 0, className = "" }: { delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden="true" className={`relative block h-px w-full bg-night/12 ${className}`}>
      <motion.span
        className="absolute inset-0 origin-left bg-night"
        {...(reduce
          ? {}
          : {
              initial: { scaleX: 0 },
              whileInView: { scaleX: 1 },
              viewport: { once: true, margin: "0px 0px -10% 0px" },
              transition: { duration: 1.6, delay, ease: [0.65, 0, 0.35, 1] },
            })}
      />
    </span>
  );
}
