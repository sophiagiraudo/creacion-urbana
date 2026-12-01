"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ISO } from "@/components/brand/generated/logo-strokes";
import { Blueprint } from "@/components/illustrations/Blueprint";
import { media } from "@/data/media";
import { isPublishable } from "@/lib/media";

const stages = [
  { title: "Idea", text: "Detectamos el potencial de cada propiedad y lo convertimos en un proyecto." },
  { title: "Transformación", text: "Diseñamos, coordinamos la obra y cuidamos cada detalle del proceso." },
  { title: "Entrega", text: "Espacios terminados, listos para habitar o para invertir." },
];

const view = { once: true, margin: "0px 0px -15% 0px" } as const;
const ease = [0.65, 0, 0.35, 1] as const;

/** Idea: el isotipo se dibuja trazo por trazo. */
function IdeaDrawing() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox={`0 0 ${ISO.width} ${ISO.height}`} className="w-[56%]" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinejoin="miter" strokeMiterlimit={10}>
        {ISO.strokes.map((s, i) => (
          <motion.path
            key={i}
            d={s.d}
            strokeWidth={s.width * 1.8}
            {...(reduce
              ? {}
              : {
                  initial: { pathLength: 0, opacity: 0 },
                  whileInView: { pathLength: 1, opacity: 1 },
                  viewport: view,
                  transition: {
                    pathLength: { duration: 1.8, delay: 0.2 + i * 0.25, ease },
                    opacity: { duration: 0.01, delay: 0.2 + i * 0.25 },
                  },
                })}
          />
        ))}
      </g>
      <motion.g
        {...(reduce
          ? {}
          : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: view, transition: { duration: 0.6, delay: 1.6 } })}
      >
        {ISO.fills.map((f, i) => (
          <path key={i} d={f.d} fill="currentColor" />
        ))}
      </motion.g>
    </svg>
  );
}

/** Entrega: la obra aparece desenfocada y entra en foco. */
function DeliveryImage() {
  const reduce = useReducedMotion();
  const asset = media.atardecerFrente;
  if (!isPublishable(asset)) return null;
  return (
    <motion.div
      className="absolute inset-0"
      {...(reduce
        ? {}
        : {
            initial: { filter: "blur(18px)", scale: 1.08, opacity: 0.4 },
            whileInView: { filter: "blur(0px)", scale: 1, opacity: 1 },
            viewport: view,
            transition: { duration: 1.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] },
          })}
    >
      <Image src={asset.src} alt={asset.alt} fill sizes="96px" className="object-cover" />
    </motion.div>
  );
}

/** Proceso en una fila compacta: tres pasos con un dibujo chico y una línea que los une. */
export function ProcessStages() {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      {/* Línea que conecta las etapas (escritorio) */}
      <motion.span
        aria-hidden="true"
        className="absolute left-0 right-[calc((100%-4rem)/3-3rem)] top-12 hidden h-px origin-left bg-paper/20 md:block"
        {...(reduce
          ? {}
          : { initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: view, transition: { duration: 1.6, ease } })}
      />
      <ol aria-label="Cómo trabajamos" className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {stages.map((stage, i) => (
          <motion.li
            key={stage.title}
            className="flex gap-5 md:flex-col md:gap-6"
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: view,
                  transition: { duration: 0.7, delay: 0.25 + i * 0.2, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-paper/20 bg-night text-paper/75">
              {i === 0 ? <IdeaDrawing /> : null}
              {i === 1 ? <Blueprint labels={false} furnish={false} weight={3.2} delay={0.6} pace={0.6} className="w-[78%]" /> : null}
              {i === 2 ? <DeliveryImage /> : null}
            </div>
            <div>
              <p className="type-eyebrow text-sky">0{i + 1}</p>
              <h3 className="mt-2 font-serif text-[1.5rem] font-light leading-none text-paper">{stage.title}</h3>
              <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-paper/70">{stage.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
