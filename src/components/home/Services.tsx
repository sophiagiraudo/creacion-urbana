"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/data/content";
import { RenderImage } from "@/components/ui/RenderImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Accent } from "@/components/ui/WipeWord";

/**
 * Qué hacemos: lista editorial con hairlines.
 * En escritorio la imagen lateral cambia al scrollear, con hover y con foco; en móvil cada fila muestra su imagen.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const current = services[active] ?? services[0];
  const listRef = useRef<HTMLUListElement>(null);

  // Escritorio: la fila que cruza el centro de la pantalla pasa a ser la activa (la imagen cambia al scrollear).
  useEffect(() => {
    const list = listRef.current;
    if (!list || !window.matchMedia("(min-width: 1024px)").matches) return;
    const rows = Array.from(list.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(rows.indexOf(e.target as HTMLElement));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="bg-ivory">
      <div className="shell grid-12 py-24 md:py-36">
        <div className="col-span-4 md:col-span-12">
          <SectionLabel>Qué hacemos</SectionLabel>
          <h2 id="servicios-titulo" className="type-headline mt-8 max-w-[16ch] text-night">
            Tres formas de <Accent>crear valor.</Accent>
          </h2>
        </div>

        <ul ref={listRef} className="col-span-4 mt-16 md:col-span-12 md:mt-24 lg:col-span-7">
          {services.map((s, i) => {
            const isActive = i === active;
            return (
              <li
                key={s.number}
                onMouseEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
                className="border-t border-line last:border-b"
              >
                <Link href="/#contacto" className="grid grid-cols-[1fr_auto] gap-x-6 py-8 md:py-12">
                                    <span>
                    <span
                      className={`type-title block transition-colors duration-500 ${
                        isActive ? "text-night" : "text-night lg:text-muted"
                      }`}
                    >
                      {s.title}
                    </span>
                    <span className="mt-3 block max-w-[30rem] text-[0.9375rem] leading-relaxed text-body">
                      {s.description}
                    </span>
                    <span className="sr-only"> Consultar por este servicio.</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`self-center transition-all duration-500 ${
                      isActive ? "-translate-y-0.5 translate-x-0.5 text-night" : "text-muted"
                    }`}
                  >
                    ↗
                  </span>
                </Link>
                <div className="pb-8 lg:hidden">
                  <RenderImage asset={s.image} ratio={4 / 3} native sizes="(min-width: 768px) 560px, 100vw" />
                </div>
              </li>
            );
          })}
        </ul>

        {/* Imagen que cambia con hover/foco (escritorio) */}
        <div className="relative col-span-4 col-start-9 mt-24 hidden lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[4/3] overflow-hidden">
              <AnimatePresence initial={false} mode="sync">
                {current ? (
                  <motion.div
                    key={current.number}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <RenderImage asset={current.image} ratio={4 / 3} sizes="420px" className="h-full" />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <p className="type-eyebrow mt-4 text-muted">{current?.title}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
