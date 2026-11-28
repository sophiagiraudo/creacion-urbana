"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Detalle de plano para fondos: esquina de muro, puerta con su giro y dos cotas.
 * Espejado: la esquina queda a la derecha y las cotas hacia afuera. Se dibuja una vez al entrar en pantalla.
 * Decorativo; hereda el color con `currentColor`.
 */
const lines = [
  // Muro en L (doble línea)
  { d: "M60 40 L60 300 L420 300", w: 1.25, at: 0 },
  { d: "M76 40 L76 284 L250 284 M330 284 L420 284", w: 1.25, at: 0.15 },
  // Puerta: hoja
  { d: "M250 284 L250 204", w: 1.25, at: 0.9 },
  // Cota horizontal + marcas
  { d: "M60 352 L420 352", w: 0.75, at: 0.5 },
  { d: "M52 360 L68 344 M242 360 L258 344 M412 360 L428 344", w: 0.75, at: 0.8 },
  { d: "M60 312 L60 362 M250 296 L250 362 M420 312 L420 362", w: 0.5, at: 0.6 },
  // Cota vertical + marcas
  { d: "M12 40 L12 300", w: 0.75, at: 0.55 },
  { d: "M4 48 L20 32 M4 308 L20 292", w: 0.75, at: 0.85 },
  { d: "M2 40 L52 40 M2 300 L52 300", w: 0.5, at: 0.65 },
];

export function PlanSketch({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const view = { once: true, margin: "0px 0px -10% 0px" } as const;

  return (
    <svg viewBox="0 0 440 380" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <g transform="translate(440 0) scale(-1 1)">
        {lines.map((l) => (
          <motion.path
            key={l.d}
            d={l.d}
            strokeWidth={l.w}
            {...(reduce
              ? {}
              : {
                  initial: { pathLength: 0, opacity: 0 },
                  whileInView: { pathLength: 1, opacity: 1 },
                  viewport: view,
                  transition: {
                    pathLength: { duration: 1.4, delay: 0.2 + l.at, ease: [0.65, 0, 0.35, 1] },
                    opacity: { duration: 0.01, delay: 0.2 + l.at },
                  },
                })}
          />
        ))}
        {/* Giro de la puerta */}
        <motion.path
          d="M250 204 A80 80 0 0 1 330 284"
          strokeWidth={0.75}
          strokeDasharray="3 5"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                viewport: view,
                transition: { duration: 0.8, delay: 1.6 },
              })}
        />
      </g>
      <motion.g
        fill="currentColor"
        stroke="none"
        fontFamily="var(--font-manrope), sans-serif"
        fontSize={11}
        letterSpacing={1.5}
        textAnchor="middle"
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: view,
              transition: { duration: 0.8, delay: 1.8 },
            })}
      >
        <text x={285} y={344}>2,85</text>
        <text x={105} y={344}>2,70</text>
        <text x={-170} y={440} transform="rotate(-90)">3,20</text>
      </motion.g>
    </svg>
  );
}
