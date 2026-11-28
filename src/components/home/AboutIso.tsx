"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ISO } from "@/components/brand/logo-paths";

/**
 * Isotipo de fondo de "Nosotros", en líneas finas y recortado.
 * Se arma igual que en la intro (las líneas se dibujan una por una y aparece el triángulo)
 * cuando la sección entra en pantalla, y se desarma al salir; al volver, se arma de nuevo.
 * Con reduced motion queda dibujado y quieto.
 */
const delays = [0, 0.18, 0.42, 0.52];
const ease = [0.65, 0, 0.35, 1] as const;

export function AboutIso({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.35 });
  const shown = reduce || inView;

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg viewBox={`0 0 ${ISO.width} ${ISO.height}`} className="h-full w-full overflow-visible" fill="none">
        <g stroke="currentColor" strokeLinejoin="miter" strokeMiterlimit={10}>
          {ISO.strokes.map((s, i) => (
            <motion.path
              key={i}
              d={s.d}
              vectorEffect="non-scaling-stroke"
              strokeWidth={1}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={shown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={
                shown
                  ? {
                      pathLength: { duration: 1.6, delay: 0.2 + (delays[i] ?? 0) * 1.5, ease },
                      opacity: { duration: 0.01, delay: 0.2 + (delays[i] ?? 0) * 1.5 },
                    }
                  : {
                      pathLength: { duration: 0.8, delay: (delays.length - 1 - i) * 0.08, ease },
                      opacity: { duration: 0.3, delay: 0.6 },
                    }
              }
            />
          ))}
        </g>
        {ISO.fills.map((f, i) => (
          <motion.path
            key={i}
            d={f.d}
            fill="currentColor"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: shown ? 1 : 0 }}
            transition={{ duration: shown ? 0.5 : 0.25, delay: shown ? 1.6 : 0 }}
          />
        ))}
      </svg>
    </div>
  );
}
