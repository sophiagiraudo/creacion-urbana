"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ISO } from "@/components/brand/generated/logo-strokes";

/**
 * Isotipo de fondo de "Nosotros", en líneas finas.
 * Se arma con la misma animación que el loader (mismos tiempos, curva y orden de los trazos;
 * el triángulo aparece al final) y queda en loop mientras está en pantalla: se dibuja, se sostiene,
 * se desarma y vuelve a empezar. Al salir de pantalla se desarma.
 * Con reduced motion queda dibujado y quieto.
 */
const delays = [0, 0.18, 0.42, 0.52]; // = Iso animated (loader)
const ease = [0.65, 0, 0.35, 1] as const; // = .site-loader__iso
const START = 0.15;
const DRAWN = START + 0.52 + 1.1; // s hasta que termina el último trazo
const HOLD = 3; // s que queda armado
const UNDRAWN = 0.6 + 0.06 * 3 + 0.5; // s que tarda en desarmarse + pausa antes de volver

export function AboutIso({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.25 });
  const [erased, setErased] = useState(false);

  // Loop: armado (DRAWN + HOLD) → desarmado (UNDRAWN) → vuelve a armarse, mientras está en pantalla.
  useEffect(() => {
    if (!inView || reduce) return;
    let timer = 0;
    const step = (erase: boolean) => {
      timer = window.setTimeout(
        () => {
          setErased(erase);
          step(!erase);
        },
        (erase ? DRAWN + HOLD : UNDRAWN) * 1000,
      );
    };
    step(true);
    return () => {
      window.clearTimeout(timer);
      setErased(false);
    };
  }, [inView, reduce]);

  const shown = reduce || (inView && !erased);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg viewBox={`0 0 ${ISO.width} ${ISO.height}`} className="h-full w-full overflow-visible" fill="none">
        <g stroke="currentColor" strokeLinejoin="miter" strokeMiterlimit={10}>
          {ISO.strokes.map((s, i) => (
            <motion.path
              key={i}
              d={s.d}
              vectorEffect="non-scaling-stroke"
              strokeWidth={1.75}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={shown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={
                shown
                  ? {
                      pathLength: { duration: 1.1, delay: START + (delays[i] ?? 0), ease },
                      opacity: { duration: 0.01, delay: START + (delays[i] ?? 0) },
                    }
                  : {
                      pathLength: { duration: 0.6, delay: (delays.length - 1 - i) * 0.06, ease },
                      opacity: { duration: 0.25, delay: 0.5 },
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
            transition={{ duration: shown ? 0.3 : 0.2, delay: shown ? START + 0.9 : 0, ease: "easeOut" }}
          />
        ))}
      </svg>
    </div>
  );
}
