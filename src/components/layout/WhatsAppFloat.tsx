"use client";

import { useEffect, useRef, useState } from "react";
import { contactChannels } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

/**
 * Botón flotante de WhatsApp, abajo a la derecha en todas las páginas. Solo aparece si el canal está confirmado.
 * Azul noche; cuando pasa por encima de una sección del mismo azul (las marcadas con `.on-dark`:
 * Nosotros, footer) cambia a beige con el ícono en azul, para no perderse.
 */
export function WhatsAppFloat() {
  const wa = contactChannels.whatsapp;
  const ref = useRef<HTMLAnchorElement>(null);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const btn = ref.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const dark = Array.from(document.querySelectorAll<HTMLElement>("section.on-dark, footer.on-dark")).some((el) => {
        const b = el.getBoundingClientRect();
        return b.top <= y && b.bottom >= y;
      });
      setOnDark(dark);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!wa.verified || !wa.href) return null;
  return (
    <a
      ref={ref}
      href={wa.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp (se abre en una pestaña nueva)"
      className={`fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full shadow-[0_8px_24px_rgba(36,45,54,0.3)] transition-[background-color,color,transform] duration-500 hover:scale-105 md:bottom-8 md:right-8 ${
        onDark ? "bg-lamina text-night" : "bg-night text-paper"
      }`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
