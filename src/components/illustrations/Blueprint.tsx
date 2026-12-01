"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/**
 * Plano de planta (vivienda) que se dibuja línea por línea al entrar en pantalla.
 * Decorativo: hereda el color con `currentColor`; la opacidad la define quien lo usa.
 * Con `loop`, mientras está en pantalla se dibuja, se sostiene, se borra y vuelve a empezar.
 */

const HOLD = 3; // s que queda dibujado antes de borrarse (loop)
const ERASE = 0.9; // s que tarda en borrarse
const GAP = 0.5; // s en blanco antes de volver a dibujar

// Muros (trazo grueso) con huecos para puertas y ventanas.
const walls = [
  // Exterior
  "M100 100 L220 100 M420 100 L940 100 M1040 100 L1100 100",
  "M1100 100 L1100 200 M1100 320 L1100 660",
  "M1100 660 L780 660 M700 660 L520 660 M180 660 L100 660",
  "M100 660 L100 320 M100 200 L100 100",
  // Interiores
  "M620 100 L620 470 M620 540 L620 660",
  "M100 420 L300 420 M380 420 L620 420",
  "M860 100 L860 340",
  "M620 420 L700 420 M770 420 L1100 420",
  "M900 420 L900 500 M900 570 L900 660",
];

// Ventanas: doble línea fina dentro de cada hueco.
const windows = [
  "M220 96 L420 96 M220 104 L420 104",
  "M940 96 L1040 96 M940 104 L1040 104",
  "M1096 200 L1096 320 M1104 200 L1104 320",
  "M96 200 L96 320 M104 200 L104 320",
  "M180 656 L520 656 M180 664 L520 664",
];

// Puertas: hoja + arco de giro.
const doors = [
  { leaf: "M700 660 L700 590", arc: "M700 590 A70 70 0 0 1 770 660" },
  { leaf: "M620 470 L690 470", arc: "M690 470 A70 70 0 0 1 620 540" },
  { leaf: "M770 420 L770 490", arc: "M770 490 A70 70 0 0 1 700 420" },
  { leaf: "M900 500 L960 500", arc: "M960 500 A60 60 0 0 1 900 570" },
  { leaf: "M860 340 L800 340", arc: "M800 340 A60 60 0 0 0 860 400" },
];

// Equipamiento (trazo fino).
const furniture = [
  // Mesa de comedor y sillas
  "M380 190 L540 190 L540 280 L380 280 Z",
  "M395 172 L425 172 M450 172 L480 172 M505 172 L535 172 M395 298 L425 298 M450 298 L480 298 M505 298 L535 298",
  // Sofá
  "M150 300 L330 300 L330 380 L150 380 Z M150 320 L330 320",
  // Mesada de cocina en L
  "M640 120 L840 120 L840 180 M640 120 L640 300 L700 300 L700 180 L840 180",
  // Cama
  "M920 150 L1080 150 L1080 330 L920 330 Z M920 200 L1080 200",
  // Baño: inodoro y ducha
  "M1040 600 L1080 600 L1080 640 L1040 640 Z M960 440 L1080 440 L1080 520 L960 520",
  // Cama 2
  "M650 520 L780 520 L780 640 L650 640 Z M650 560 L780 560",
];

// Cotas
const dims = [
  "M100 50 L1100 50",
  "M100 40 L100 60 M620 40 L620 60 M860 40 L860 60 M1100 40 L1100 60",
  "M50 100 L50 660",
  "M40 100 L60 100 M40 420 L60 420 M40 660 L60 660",
];

const labels = [
  { x: 360, y: 350, t: "ESTAR · COMEDOR", s: "28,4 m²" },
  { x: 740, y: 250, t: "COCINA", s: "9,6 m²" },
  { x: 980, y: 395, t: "DORMITORIO", s: "11,2 m²" },
  { x: 360, y: 560, t: "GALERÍA", s: "14,8 m²" },
  { x: 715, y: 470, t: "DORM. 2", s: "" },
  { x: 1000, y: 560, t: "BAÑO", s: "" },
];

const dimLabels = [
  { x: 360, y: 40, t: "5,20" },
  { x: 740, y: 40, t: "2,40" },
  { x: 980, y: 40, t: "2,40" },
];

interface BlueprintProps {
  className?: string;
  /** Segundos de espera antes de empezar a dibujar (p. ej. para esperar al loader). */
  delay?: number;
  /** Multiplicador del grosor de los muros. */
  weight?: number;
  /** Muestra nombres de ambientes y cotas. */
  labels?: boolean;
  /** Muestra el equipamiento (mesa, camas, mesada…). */
  furnish?: boolean;
  /** Velocidad: 1 = normal, 2 = el doble de lento. */
  pace?: number;
  /** Repite el dibujo en loop mientras está en pantalla. */
  loop?: boolean;
}

export function Blueprint({
  className = "",
  delay = 0,
  weight = 1,
  labels: showLabels = true,
  furnish = true,
  pace = 1,
  loop = false,
}: BlueprintProps) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: !loop, margin: "0px 0px -10% 0px" });
  const [erased, setErased] = useState(false);
  const [cycle, setCycle] = useState(0);
  const shown = inView && !erased;

  // Último trazo en terminar (≈ etiquetas a los 2 s + su fundido) → duración del dibujo.
  const drawTime = (2 + 0.8) * pace;

  // Loop: dibujado (+ HOLD) → borrado (ERASE + GAP) → nueva vuelta, mientras está en pantalla.
  useEffect(() => {
    if (!loop || !inView) return;
    // La espera inicial (p. ej. el loader) solo cuenta en la primera vuelta.
    const first = cycle === 0 ? delay : 0;
    const erase = window.setTimeout(() => setErased(true), (first + drawTime + HOLD) * 1000);
    const again = window.setTimeout(
      () => {
        setErased(false);
        setCycle((c) => c + 1);
      },
      (first + drawTime + HOLD + ERASE + GAP) * 1000,
    );
    return () => {
      window.clearTimeout(erase);
      window.clearTimeout(again);
      setErased(false);
    };
  }, [loop, inView, cycle, delay, drawTime]);

  const start = cycle === 0 ? delay : 0;
  const t = (n: number) => start + n * pace;
  const hidden = { duration: ERASE * 0.4, delay: ERASE * 0.6 };

  const draw = (at: number, duration = 1.6) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: shown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
          transition: shown
            ? {
                pathLength: { duration: duration * pace, delay: t(at), ease: [0.65, 0, 0.35, 1] as const },
                opacity: { duration: 0.01, delay: t(at) },
              }
            : { pathLength: { duration: ERASE, ease: [0.65, 0, 0.35, 1] as const }, opacity: hidden },
        };
  const fade = (at: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: shown ? 1 : 0 },
          transition: shown ? { duration: 0.8, delay: t(at) } : { duration: ERASE * 0.5 },
        };

  return (
    <svg ref={ref} viewBox="0 0 1200 720" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      <g strokeWidth={9 * weight} strokeLinecap="square">
        {walls.map((d, i) => (
          <motion.path key={d} d={d} {...draw(i * 0.08, 1.8)} />
        ))}
      </g>
      <g strokeWidth={1.5}>
        {windows.map((d, i) => (
          <motion.path key={d} d={d} {...draw(0.9 + i * 0.06, 0.8)} />
        ))}
        {doors.map((door, i) => (
          <g key={door.leaf}>
            <motion.path d={door.leaf} strokeWidth={2.5} {...draw(1.1 + i * 0.08, 0.6)} />
            <motion.path d={door.arc} strokeDasharray="4 6" {...fade(1.4 + i * 0.08)} />
          </g>
        ))}
        {furnish
          ? furniture.map((d, i) => <motion.path key={d} d={d} strokeWidth={1.25} {...draw(1.5 + i * 0.07, 1.2)} />)
          : null}
        {showLabels ? dims.map((d, i) => <motion.path key={d} d={d} strokeWidth={1} {...draw(0.4 + i * 0.1, 1.2)} />) : null}
      </g>
      {showLabels ? (
        <motion.g
          fill="currentColor"
          stroke="none"
          fontFamily="var(--font-manrope), sans-serif"
          textAnchor="middle"
          {...fade(2)}
        >
          {labels.map((l) => (
            <g key={l.t}>
              <text x={l.x} y={l.y} fontSize={15} fontWeight={600} letterSpacing={3}>
                {l.t}
              </text>
              {l.s ? (
                <text x={l.x} y={l.y + 22} fontSize={13} letterSpacing={1}>
                  {l.s}
                </text>
              ) : null}
            </g>
          ))}
          {dimLabels.map((l) => (
            <text key={l.x} x={l.x} y={l.y} fontSize={13} letterSpacing={1}>
              {l.t}
            </text>
          ))}
          <text x={36} y={385} fontSize={13} letterSpacing={1} transform="rotate(-90 36 385)">
            5,60
          </text>
        </motion.g>
      ) : null}
    </svg>
  );
}
