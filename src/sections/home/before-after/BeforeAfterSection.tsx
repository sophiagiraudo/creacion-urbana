"use client";

import { useState } from "react";
import { publishedTransformations } from "@/data/transformations";
import { isDev } from "@/config/env";
import { BeforeAfter } from "@/components/media/BeforeAfter";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { Accent } from "@/components/motion/WipeWord";

/**
 * Antes y después (fondo base).
 * El comparador muestra pares de fotos reales verificadas (src/data/content.ts → transformations).
 * Si hay varios, se eligen con pestañas. Sin pares cargados: en desarrollo se ve el marco vacío
 * como guía; en producción solo el texto y el CTA.
 */
export function BeforeAfterSection() {
  const items = publishedTransformations;
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];

  return (
    <section id="antes-y-despues" aria-labelledby="antes-despues-titulo" className="bg-lamina">
      <div className="shell grid-12 items-center gap-y-14 py-24 md:py-32">
        <div className="col-span-4 md:col-span-12 lg:col-span-4 lg:pr-6">
          <SectionLabel>Antes y después</SectionLabel>
          <Reveal>
            <h2 id="antes-despues-titulo" className="type-headline mt-8 text-night">
              El potencial de lo que <Accent>ya existe.</Accent>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-[20rem] text-[0.9375rem] leading-relaxed text-body">
              Compramos casas deterioradas y las convertimos en espacios para volver a habitar.
            </p>
            <ArrowLink href="/#servicios" className="mt-10">
              Ver cómo trabajamos
            </ArrowLink>
          </Reveal>

          {items.length > 1 ? (
            <div role="tablist" aria-label="Transformaciones" className="mt-12 flex flex-wrap gap-6">
              {items.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={i === active}
                  aria-controls="antes-despues-panel"
                  onClick={() => setActive(i)}
                  className={`type-eyebrow border-b pb-1 transition-colors ${
                    i === active ? "border-night text-night" : "border-transparent text-muted hover:text-night"
                  }`}
                >
                  {t.title}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div
          id="antes-despues-panel"
          {...(items.length > 1 ? { role: "tabpanel", "aria-label": current?.title } : {})}
          className="col-span-4 md:col-span-12 lg:col-span-7 lg:col-start-6"
        >
          {current ? (
            <Reveal>
              <BeforeAfter
                key={current.id}
                before={current.before}
                after={current.after}
                title={current.title}
                sizes="(min-width: 1600px) 960px, (min-width: 1024px) 64vw, 100vw"
              />
            </Reveal>
          ) : isDev ? (
            <div className="relative flex aspect-[3/2] items-center justify-center border border-dashed border-control">
              <p className="max-w-[22rem] px-5 py-4 text-center text-sm text-body">
                <strong className="block text-night">Solo visible en desarrollo</strong>
                Faltan fotos reales del antes y el después (mismo lugar y ángulo). Cargarlas en{" "}
                <code className="text-night">src/data/content.ts</code>.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
