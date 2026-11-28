"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Activa la secuencia horizontal vinculada al scroll solo en escritorio (≥1024px)
 * y sin prefers-reduced-motion. El scroll sigue siendo nativo: el desplazamiento vertical
 * se traduce en desplazamiento horizontal mientras la sección está fijada.
 * GSAP anima únicamente `x` del track (Motion no lo toca).
 */
export function ProjectsSequence({ children }: { children: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"grid" | "horizontal">("grid");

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
      className="projects bg-sky-soft"
    >
      {children}
    </section>
  );
}
