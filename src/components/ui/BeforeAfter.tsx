"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { MediaAsset } from "@/lib/media";

interface BeforeAfterProps {
  before: MediaAsset;
  after: MediaAsset;
  title: string;
  sizes?: string;
}

/**
 * Comparador antes/después.
 * - Se arrastra sobre la imagen (input range nativo superpuesto) y funciona con teclado:
 *   flechas, Inicio/Fin, RePág/AvPág.
 * - Usar SOLO con dos fotografías reales del mismo lugar y ángulo.
 */
export function BeforeAfter({ before, after, title, sizes = "(min-width: 1024px) 60vw, 100vw" }: BeforeAfterProps) {
  const [value, setValue] = useState(50);
  const id = useId();

  return (
    <figure>
      <div
        className="group/ba relative overflow-hidden bg-stone outline-offset-4 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-sky-deep"
        style={{ aspectRatio: after.width / after.height }}
      >
        <Image src={after.src} alt={`Después: ${after.alt}`} fill sizes={sizes} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Image src={before.src} alt={`Antes: ${before.alt}`} fill sizes={sizes} className="object-cover" />
        </div>

        {/* Divisor y tirador */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-[2px] bg-paper" style={{ left: `${value}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-sm text-night">
            ⇆
          </span>
        </div>

        <span className="type-eyebrow pointer-events-none absolute left-0 top-0 bg-paper/90 px-3 py-2 text-night">Antes</span>
        <span className="type-eyebrow pointer-events-none absolute right-0 top-0 bg-paper/90 px-3 py-2 text-night">Después</span>

        <label htmlFor={id} className="sr-only">
          Comparar antes y después: {title}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-valuetext={`${value}% antes, ${100 - value}% después`}
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none opacity-0"
        />
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-muted">
        <span>{title}</span>
        <span className="text-xs">Arrastrá o usá las flechas del teclado</span>
      </figcaption>
    </figure>
  );
}
