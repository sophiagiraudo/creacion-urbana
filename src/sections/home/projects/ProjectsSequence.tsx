"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Activa la secuencia horizontal vinculada al scroll solo en escritorio (≥1024px)
 * y sin prefers-reduced-motion. El scroll sigue siendo nativo: el desplazamiento vertical
 * se traduce en desplazamiento horizontal mientras la sección está fijada.
 * GSAP anima únicamente `x` del track (Motion no lo toca).
 *
 * Fondo: cambia (lámina / hueso) con cada panel del recorrido. En horizontal el panel activo sale del
 * progreso del scroll fijado; en la grilla vertical, es el que contiene la línea media de la pantalla.
 */
const TONES = ["#d8d2c6", "#fafafa"] as const; // = lamina / ivory

export function ProjectsSequence({ children }: { children: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"grid" | "horizontal">("grid");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const panels = Array.from(section.querySelectorAll<HTMLElement>(".project-panel"));
    let frame = 0;
    const update = () => {
      frame = 0;
      // Horizontal: el progreso del recorrido fijado se reparte entre los paneles
      // (intro y cierre son angostos y nunca llegan al centro de la pantalla).
      const st = section.dataset.mode === "horizontal" ? ScrollTrigger.getAll().find((t) => t.trigger === section) : undefined;
      if (st) {
        setActive(Math.round(st.progress * (panels.length - 1)));
        return;
      }
      const cy = window.innerHeight / 2;
      const i = panels.findIndex((p) => {
        const r = p.getBoundingClientRect();
        return r.top <= cy && r.bottom > cy;
      });
      if (i !== -1) setActive(i);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      setMode("horizontal");
      return () => setMode("grid");
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (mode !== "horizontal") return;
    const section = sectionRef.current;
    const track = section?.querySelector<HTMLElement>(".projects-track");
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 72px",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, section);

    // Recalcular cuando cargan las fuentes/imágenes.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    void document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [mode]);

  return (
    <section
      ref={sectionRef}
      id="proyectos"
      data-mode={mode}
      aria-labelledby="proyectos-titulo"
      className="projects transition-colors duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ backgroundColor: TONES[active % TONES.length] }}
    >
      {children}
    </section>
  );
}
