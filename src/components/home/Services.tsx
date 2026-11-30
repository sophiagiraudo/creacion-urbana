"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/data/content";
import { RenderImage } from "@/components/ui/RenderImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Accent } from "@/components/ui/WipeWord";
import { Arrow } from "@/components/ui/Arrow";
import { ArrowLink } from "@/components/ui/ArrowLink";

/**
 * Qué hacemos: lista editorial con hairlines.
 * En escritorio la imagen lateral cambia al scrollear, con hover y con foco.
 * En móvil y tablet cada fila es un desplegable (título + ícono); al abrirlo muestra texto, imagen y CTA.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const current = services[active] ?? services[0];
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(0);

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
      <div className="shell grid-12 py-20 md:py-36">
        <div className="col-span-4 md:col-span-12">
          <SectionLabel>Qué hacemos</SectionLabel>
          <h2 id="servicios-titulo" className="type-headline mt-8 max-w-[16ch] text-night">
            Tres formas de <Accent>crear valor.</Accent>
          </h2>
        </div>

        <ul ref={listRef} className="col-span-4 mt-10 md:col-span-12 md:mt-16 lg:col-span-7 lg:mt-24">
          {services.map((s, i) => {
            const isActive = i === active;
            return (
              <li
                key={s.number}
                onMouseEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
                className="border-t border-line last:border-b"
              >
                {/* Escritorio: fila enlazada; la imagen se muestra al costado. */}
                <Link href="/#contacto" className="hidden grid-cols-[1fr_auto] gap-x-6 py-12 lg:grid">
                  <span>
                    <span className={`type-title block transition-colors duration-500 ${isActive ? "text-night" : "text-muted"}`}>
                      {s.title}
                    </span>
                    <span className="mt-3 block max-w-[30rem] text-[0.9375rem] leading-relaxed text-body">
                      {s.description}
                    </span>
                    <span className="sr-only"> Consultar por este servicio.</span>
                  </span>
                  <Arrow
                    direction="up-right"
                    className={`self-center text-xl transition-all duration-500 ${
                      isActive ? "-translate-y-0.5 translate-x-0.5 text-night" : "text-muted"
                    }`}
                  />
                </Link>

                {/* Móvil y tablet: desplegable. */}
                <div className="lg:hidden">
                  <h3>
                    <button
                      type="button"
                      id={`servicio-${s.number}`}
                      aria-expanded={open === i}
                      aria-controls={`servicio-${s.number}-panel`}
                      onClick={() => setOpen(open === i ? null : i)}
                      className="flex w-full items-center gap-4 py-5 text-left"
                    >
                      <span className="type-eyebrow w-6 shrink-0 text-sky-strong">{s.number}</span>
                      <span className="type-title flex-1 text-night">{s.title}</span>
                      <span aria-hidden="true" className="relative size-4 shrink-0 text-night">
                        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                        <span
                          className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-300 ${
                            open === i ? "scale-y-0" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open === i ? (
                      <motion.div
                        id={`servicio-${s.number}-panel`}
                        role="region"
                        aria-labelledby={`servicio-${s.number}`}
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="pb-6 pl-10">
                          <p className="max-w-[30rem] text-[0.9375rem] leading-relaxed text-body">{s.description}</p>
                          <RenderImage
                            asset={s.image}
                            ratio={16 / 10}
                            native
                            className="mt-5"
                            sizes="(min-width: 768px) 640px, 100vw"
                          />
                          <ArrowLink href="/#contacto" arrow="up-right" className="mt-5">
                            Consultar
                          </ArrowLink>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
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
