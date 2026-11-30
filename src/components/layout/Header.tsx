"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/config/site";
import { getLenis } from "@/lib/scroll";
import { LogoHorizontal } from "@/components/brand/Logo";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  // Bloqueo de scroll, foco inicial, Escape y trampa de foco mientras el menú está abierto.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    getLenis()?.stop();

    const focusables = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
    // El foco va al panel (sin contorno) y no al primer link, para que "Inicio" no aparezca marcado.
    panelRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [buttonRef.current, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onResize);

    return () => {
      root.style.overflow = prevOverflow;
      getLenis()?.start();
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open, close]);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${open ? "border-paper/10" : "border-line"}`}>
      {/* El blur va en una capa aparte: backdrop-filter en el <header> convertiría al header en el
          contenedor de los hijos `fixed` y el panel del menú móvil quedaría con altura 0. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-colors duration-300 ${
          open ? "bg-night" : "bg-ivory/75 backdrop-blur-xl backdrop-saturate-150"
        }`}
      />
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/#inicio"
          onClick={() => close(false)}
          className={`transition-colors duration-300 ${open ? "text-paper" : "text-night"}`}
          aria-label="Creación Urbana, ir al inicio"
        >
          <LogoHorizontal />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-10">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="type-eyebrow relative py-2 text-night after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-night after:transition-transform after:duration-500 hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden sm:block">
            <ArrowLink href="/#contacto" arrow="up-right" className="pt-2">
              Conversemos
            </ArrowLink>
          </span>

          <button
            ref={buttonRef}
            type="button"
            className={`-mr-2.5 flex h-11 w-11 items-center justify-center text-[0.8125rem] font-semibold tracking-[0.04em] transition-colors duration-300 lg:hidden ${open ? "text-paper" : "text-night"}`}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            {/* Solo ícono; el nombre accesible va en aria-label. */}
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-[2px] w-6 bg-current transition-transform duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[2px] bg-current transition-all duration-300 ${
                  open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id={menuId}
            data-lenis-prevent
            tabIndex={-1}
            className="on-dark fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-night outline-none lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menú móvil" className="shell flex min-h-full flex-col justify-between py-10">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-paper/10"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => close(false)}
                      className="flex items-baseline gap-4 py-4 font-serif text-[2.25rem] leading-none text-paper"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ArrowLink href="/#contacto" arrow="up-right" tone="dark" onClick={() => close(false)} className="mt-10">
                Conversemos
              </ArrowLink>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
