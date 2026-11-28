"use client";

import { motion, useReducedMotion } from "motion/react";

const view = { once: true, margin: "0px 0px -5% 0px" } as const;

/**
 * Parte destacada (en cursiva) de un título: se descubre de izquierda a derecha y se asienta
 * con un leve desplazamiento, una sola vez al entrar en pantalla.
 * Se mantiene junta (no se parte entre líneas) para que no quede una palabra sola.
 */
export function WipeWord({
  children,
  className = "",
  delay = 0.15,
  wrap = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Permite partir en líneas (frases largas que no entran en el ancho del celular). */
  wrap?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`-mx-[0.08em] inline-block px-[0.08em] ${wrap ? "" : "whitespace-nowrap"} ${className}`}
      {...(reduce
        ? {}
        : {
            initial: { clipPath: "inset(-20% 100% -20% 0%)", x: -12 },
            whileInView: { clipPath: "inset(-20% 0% -20% 0%)", x: 0 },
            viewport: view,
            transition: { duration: 1, delay, ease: [0.76, 0, 0.24, 1] },
          })}
    >
      {children}
    </motion.span>
  );
}

/** Atajo: texto en cursiva de acento con la entrada animada. */
export function Accent({
  children,
  className = "",
  delay,
  wrap,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  wrap?: boolean;
}) {
  return (
    <WipeWord delay={delay} wrap={wrap}>
      <em className={`accent ${className}`}>{children}</em>
    </WipeWord>
  );
}
