"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { MediaAsset } from "@/types";
import { isPublishable } from "@/lib/media";

interface Slide {
  asset: MediaAsset;
  caption?: string;
}

interface ImageCycleProps {
  slides: Slide[];
  /** Proporción ancho/alto del marco. */
  ratio: number;
  sizes: string;
  /** Milisegundos entre imagen e imagen. */
  interval?: number;
  priority?: boolean;
  className?: string;
}

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Imágenes que se van reemplazando solas: la nueva entra con una cortina de abajo hacia arriba
 * sobre la anterior. Debajo, el pie de foto y un contador con barra de progreso.
 * Se pausa fuera de pantalla y con reduced motion queda fija en la primera.
 */
export function ImageCycle({ slides, ratio, sizes, interval = 5000, priority = false, className = "" }: ImageCycleProps) {
  const items = slides.filter((s) => isPublishable(s.asset));
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e?.isIntersecting ?? false), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !visible || items.length < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => window.clearTimeout(id);
  }, [index, visible, reduce, items.length, interval]);

  const current = items[index];
  if (!current) {
    return (
      <div className={`flex w-full items-end bg-stone ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label="Imagen pendiente de aprobación">
        <span className="type-eyebrow m-4 text-muted">Imagen pendiente de aprobación</span>
      </div>
    );
  }

  return (
    <figure ref={ref} className={`w-full ${className}`}>
      <div className="relative w-full overflow-hidden bg-stone" style={{ aspectRatio: ratio }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={current.asset.src}
            className="absolute inset-0"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 1, transition: { duration: 0, delay: 1.1 } }}
            transition={{ duration: 1.1, ease }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={current.asset.src}
                alt={current.asset.alt}
                fill
                sizes={sizes}
                priority={priority && index === 0}
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-6">
        <span className="type-eyebrow text-muted">{current.caption}</span>
        {items.length > 1 ? (
          <span aria-hidden="true" className="type-eyebrow flex items-center gap-3 text-muted">
            <span className="tabular-nums text-night">{String(index + 1).padStart(2, "0")}</span>
            <span className="relative block h-px w-10 overflow-hidden bg-night/15">
              {!reduce && visible ? (
                <motion.span
                  key={index}
                  className="absolute inset-0 origin-left bg-night"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: interval / 1000, ease: "linear" }}
                />
              ) : null}
            </span>
            <span className="tabular-nums">{String(items.length).padStart(2, "0")}</span>
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
