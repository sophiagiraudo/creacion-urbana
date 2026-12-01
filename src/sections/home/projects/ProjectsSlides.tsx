"use client";

import { Children, useEffect, useRef, useState } from "react";

/**
 * Móvil y tablet (<1024px): los proyectos en un slider horizontal con snap, que se desliza con el dedo,
 * con puntos para saltar entre proyectos. En escritorio el contenedor no existe para el layout
 * (`display: contents`, ver `.projects-slides` en globals.css) y los paneles siguen en la secuencia horizontal.
 */
export function ProjectsSlides({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.toArray(children).length; // toArray descarta los null (proyecto faltante)

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const slides = Array.from(el.children) as HTMLElement[];
      const left = el.getBoundingClientRect().left;
      let best = 0;
      let dist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.getBoundingClientRect().left - left);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (i: number) => {
    const slide = ref.current?.children[i] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <>
      <div ref={ref} className="projects-slides" data-lenis-prevent-touch>
        {children}
      </div>
      {count > 1 ? (
        <div className="projects-dots mt-6 flex items-center gap-4 lg:hidden">
          <div className="flex items-center gap-2">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ver proyecto ${i + 1} de ${count}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => go(i)}
                className="flex h-8 items-center"
              >
                <span
                  className={`block h-px transition-all duration-500 ${i === active ? "w-10 bg-night" : "w-5 bg-night/30"}`}
                />
              </button>
            ))}
          </div>
          <p aria-hidden="true" className="type-eyebrow text-muted">
            0{active + 1} / 0{count}
          </p>
        </div>
      ) : null}
    </>
  );
}
