"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ISO } from "@/components/brand/logo-paths";

/**
 * Isotipo de fondo de "Nosotros": solo líneas finas y recortado (se ve una parte).
 * Vinculado al scroll: al bajar, las líneas se van armando; al seguir bajando se borran.
 * Al subir, el recorrido se invierte. Con reduced motion queda dibujado y quieto.
 */
export function AboutIso({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg viewBox={`0 0 ${ISO.width} ${ISO.height}`} className="h-full w-full overflow-visible" fill="none">
        <g stroke="currentColor" strokeLinejoin="miter" strokeMiterlimit={10}>
          {ISO.strokes.map((s, i) => (
            <Stroke key={i} d={s.d} index={i} progress={scrollYProgress} reduce={!!reduce} />
          ))}
        </g>
      </svg>
    </div>
  );
}

// Cada línea arranca un poco después que la anterior y se borra en el orden inverso.
const starts = [0.08, 0.16, 0.28, 0.32];

function Stroke({
  d,
  index,
  progress,
  reduce,
}: {
  d: string;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const a = starts[index] ?? 0.1;
  const span = index === 0 ? 0.34 : 0.18;
  const out = 0.74 + (starts.length - 1 - index) * 0.03;
  const pathLength = useTransform(progress, [a, a + span, out, out + 0.16], [0, 1, 1, 0]);
  const opacity = useTransform(progress, [a, a + 0.02], [0, 1]);

  return (
    <motion.path
      d={d}
      vectorEffect="non-scaling-stroke"
      strokeWidth={1}
      style={reduce ? undefined : { pathLength, opacity }}
    />
  );
}
