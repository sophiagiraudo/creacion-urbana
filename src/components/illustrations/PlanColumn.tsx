"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/**
 * Plano vertical para fondos: una tira de planta que ocupa todo el alto de la sección, con una cota
 * larga de punta a punta. Se despliega de arriba hacia abajo a medida que se scrollea la sección
 * (cada trazo se dibuja cuando el scroll llega a su altura). Pensado para ir pegado al borde derecho
 * y cortado por él: los ambientes siguen fuera de pantalla.
 * Decorativo; hereda el color con `currentColor`. Con reduced motion queda dibujado.
 */

const H = 1000; // alto del viewBox
const W = 300; // ancho del viewBox (lo que excede el contenedor queda oculto)

// Divisiones de la cota (y) y sus medidas.
const ticks = [20, 300, 560, 790, 980];
const sizes = ["4,20", "3,60", "3,40", "2,80"];

type Line = { d: string; w: number; dash?: string };

// Muro exterior (doble línea) con huecos de ventana, muros interiores, puertas y aberturas.
const lines: Line[] = [
  // Muro exterior: línea de afuera y de adentro, con huecos para ventanas
  { d: "M70 20 L70 110 M70 210 L70 640 M70 730 L70 980", w: 1.1 },
  { d: "M80 20 L80 110 M80 210 L80 640 M80 730 L80 980", w: 1.1 },
  // Ventanas: líneas finas dentro de los huecos
  { d: "M73 110 L73 210 M77 110 L77 210", w: 0.5 },
  { d: "M73 640 L73 730 M77 640 L77 730", w: 0.5 },
  // Muros de arriba y abajo
  { d: "M70 20 L300 20 M70 30 L300 30", w: 1.1 },
  { d: "M70 980 L300 980 M70 970 L300 970", w: 1.1 },
  // Muros interiores (con hueco para la puerta)
  { d: "M80 300 L150 300 M220 300 L300 300", w: 1.1 },
  { d: "M80 560 L190 560 M260 560 L300 560", w: 1.1 },
  { d: "M80 790 L130 790 M200 790 L300 790", w: 1.1 },
  // Puertas: hoja
  { d: "M150 300 L150 370", w: 0.9 },
  { d: "M260 560 L260 490", w: 0.9 },
  { d: "M130 790 L130 860", w: 0.9 },
  // Giros de puerta (punteados)
  { d: "M150 370 A70 70 0 0 0 220 300", w: 0.6, dash: "3 5" },
  { d: "M260 490 A70 70 0 0 0 190 560", w: 0.6, dash: "3 5" },
  { d: "M130 860 A70 70 0 0 0 200 790", w: 0.6, dash: "3 5" },
  // Equipamiento mínimo (trazo muy fino)
  { d: "M120 120 L230 120 L230 200 L120 200 Z", w: 0.5 },
  { d: "M110 640 L200 640 L200 740 L110 740 Z M110 670 L200 670", w: 0.5 },
  // Cota larga: línea vertical, marcas oblicuas y líneas de extensión
  { d: `M30 ${ticks[0]} L30 ${ticks[ticks.length - 1]}`, w: 0.6 },
  ...ticks.map((y) => ({ d: `M22 ${y + 8} L38 ${y - 8} M24 ${y} L66 ${y}`, w: 0.5 })),
];

// Rango de scroll (0–1) en el que se dibuja cada trazo, según su altura en el plano.
function range(d: string): [number, number] {
  // Pares x,y de los comandos M/L (los arcos se ubican por su punto de partida).
  const nums = (d.split("A")[0] ?? "").match(/[\d.]+/g)?.map(Number) ?? [0, 0];
  const ys = nums.filter((_, i) => i % 2 === 1);
  const top = Math.min(...ys) / H;
  const bottom = Math.max(...ys) / H;
  const start = top * 0.85;
  return [start, Math.min(1, Math.max(start + 0.12, bottom * 0.85 + 0.08))];
}

function ScrollPath({ line, progress, reduce }: { line: Line; progress: MotionValue<number>; reduce: boolean | null }) {
  const [a, b] = range(line.d);
  const length = useTransform(progress, [a, b], [0, 1]);
  const opacity = useTransform(progress, [a, a + 0.005], [0, 1]);
  return (
    <motion.path
      d={line.d}
      strokeWidth={line.w}
      strokeDasharray={line.dash}
      vectorEffect="non-scaling-stroke"
      style={reduce || line.dash ? { opacity: reduce ? 1 : length } : { pathLength: length, opacity }}
    />
  );
}

export function PlanColumn({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // 0 cuando el borde de arriba de la sección entra por abajo de la pantalla; 1 cuando el de abajo llega al 85 %.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 85%"] });
  const labels = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMinYMid meet" className="h-full w-auto max-w-none" fill="none" stroke="currentColor">
        {lines.map((l) => (
          <ScrollPath key={l.d} line={l} progress={scrollYProgress} reduce={reduce} />
        ))}
        <motion.g
          fill="currentColor"
          stroke="none"
          fontFamily="var(--font-manrope), sans-serif"
          fontSize={10}
          letterSpacing={1.5}
          textAnchor="middle"
          style={{ opacity: reduce ? 1 : labels }}
        >
          {sizes.map((t, i) => {
            const y = ((ticks[i] ?? 0) + (ticks[i + 1] ?? 0)) / 2;
            return (
              <text key={t} x={-y} y={22} transform="rotate(-90)">
                {t}
              </text>
            );
          })}
        </motion.g>
      </svg>
    </div>
  );
}
