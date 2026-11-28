"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Desplaza su contenido unos píxeles más lento que el scroll (efecto de profundidad).
 * `amount` es el recorrido total en px; negativo invierte el sentido.
 */
export function Parallax({
  children,
  amount = 60,
  className = "",
}: {
  children: React.ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amount / 2, -amount / 2]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/** La imagen se descubre de abajo hacia arriba al entrar en pantalla, con un leve zoom out. */
export function ClipReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      {...(reduce
        ? {}
        : {
            initial: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
            whileInView: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
            viewport: { once: true, margin: "0px 0px -10% 0px" },
            transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
          })}
    >
      {children}
    </motion.div>
  );
}
