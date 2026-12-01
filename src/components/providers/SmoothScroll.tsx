"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, setLenis } from "@/lib/scroll";

/**
 * Scroll del sitio.
 * 1) Lenis (solo puntero fino y sin reduced motion), sincronizado con ScrollTrigger.
 * 2) Enlaces internos con hash ("/#seccion"): si la sección está en la página actual,
 *    se desplaza con suavidad, compensa el header y mueve el foco a la sección.
 *    Si la sección está en otra página, se deja navegar a Next normalmente.
 */
export function SmoothScroll() {
  // Enlaces con hash en la misma página (fase de captura: corre antes que next/link).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      e.preventDefault();
      history.pushState(null, "", url.hash);
      // Se difiere dos frames para que, si el menú móvil estaba abierto, primero se libere el scroll.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const lenis = getLenis();
          // La compensación del header sale del scroll-margin-top de la sección (CSS);
          // Lenis ya lo respeta, así que no se suma otro offset.
          if (lenis) {
            lenis.scrollTo(target);
          } else {
            const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
            const top = target.getBoundingClientRect().top + window.scrollY - margin;
            window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
          }
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }),
      );
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Lenis
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reduce.matches || !finePointer.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, autoRaf: false });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onReduceChange = () => {
      if (reduce.matches) {
        lenis.destroy();
        setLenis(null);
      }
    };
    reduce.addEventListener("change", onReduceChange);

    return () => {
      reduce.removeEventListener("change", onReduceChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
