import Link from "next/link";
import { media } from "@/data/media";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Blueprint } from "@/components/illustrations/Blueprint";
import { ImageCycle } from "@/components/media/ImageCycle";
import { RotatingBadge } from "@/components/motion/RotatingBadge";

const disciplines = ["Desarrollos propios", "Remodelaciones", "Asesoramiento", "Inversiones"];

/** Segundos hasta que el loader empieza a abrirse: el plano se dibuja mientras la página aparece. */
const AFTER_LOADER = 1.8;

/** Imágenes que se alternan en el hero. */
const heroSlides = [
  { asset: media.heroFachada, caption: "Paseo Los Arcos — Santa Rosa" },
  { asset: media.anochecerIzquierda, caption: "Paseo Los Arcos — Pasaje" },
  { asset: media.arcosAcceso, caption: "Paseo Los Arcos — Acceso" },
];

/**
 * Hero: titular en dos frases de igual escala (izquierda) y, a la derecha, el plano que se dibuja
 * con imágenes que se alternan y un sello giratorio sobre el borde.
 */
export function Hero() {
  return (
    <section id="inicio" aria-label="Presentación" className="relative overflow-hidden bg-ivory">
      <div className="shell grid-12 relative items-center gap-y-14 pb-10 pt-12 md:pt-16 lg:min-h-[calc(100svh-4.5rem)] lg:pb-12 lg:pt-10">
        {/* Titular + bajada */}
        <div className="relative z-10 col-span-4 md:col-span-12 lg:col-span-7">
          <h1 className="font-serif text-[clamp(2.125rem,3.8vw,4.5rem)] font-light leading-[1.02] tracking-[-0.03em]">
            <span className="reveal-line">
              <span className="text-balance" style={{ "--i": 0 } as React.CSSProperties}>
                <span className="text-muted">Donde otros ven espacios,</span> <span className="text-night">nosotros</span>
              </span>
            </span>
            <span className="reveal-line">
              <span className="text-night" style={{ "--i": 1 } as React.CSSProperties}>
                vemos <em className="reveal-wipe accent">posibilidades.</em>
              </span>
            </span>
          </h1>

          <div
            className="reveal-fade mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:gap-14"
            style={{ "--d": "450ms" } as React.CSSProperties}
          >
            <p className="max-w-[22rem] text-[0.9375rem] leading-relaxed text-body">
              Desarrolladora inmobiliaria de Santa Rosa, La Pampa. Compramos, remodelamos, construimos y
              vendemos propiedades para nuevas formas de habitar.
            </p>
            <ArrowLink href="/#proyectos" className="shrink-0">
              Ver proyectos
            </ArrowLink>
          </div>
        </div>

        {/* Plano + imagen principal + detalle superpuesto */}
        <div className="relative col-span-4 md:col-span-8 md:col-start-5 lg:col-span-5 lg:col-start-8">
          <Blueprint
            loop
            delay={AFTER_LOADER}
            weight={0.4}
            pace={0.75}
            className="pointer-events-none absolute -left-[16%] -top-[6%] w-[118%] text-night/30"
          />
          <div className="reveal-mask relative ml-[14%] mt-[10%]" style={{ animationDelay: "calc(var(--intro) + 250ms)" }}>
            <ImageCycle
              slides={heroSlides}
              sizes="(min-width: 1600px) 600px, (min-width: 1024px) 38vw, (min-width: 768px) 60vw, 100vw"
              priority
              ratio={692 / 800}
              interval={5500}
            />
          </div>
          {/* Sello giratorio, sobre el borde izquierdo de la imagen */}
          <div
            className="reveal-fade absolute bottom-[12%] left-0 z-10 md:bottom-[16%] md:left-[14%] md:-translate-x-1/2"
            style={{ "--d": "900ms" } as React.CSSProperties}
          >
            <RotatingBadge className="size-28 md:size-40" />
          </div>
        </div>

        {/* Pie del hero. Móvil: grilla 2×2 numerada y la ubicación abajo. Escritorio: una sola línea. */}
        <div
          className="reveal-fade col-span-4 flex flex-col md:col-span-12 md:flex-row md:items-end md:justify-between md:gap-6 lg:self-end"
          style={{ "--d": "700ms" } as React.CSSProperties}
        >
          <p className="type-eyebrow order-2 mt-6 border-t border-line pt-5 text-muted md:order-1 md:mt-0 md:border-0 md:pt-0">
            Santa Rosa &nbsp;/&nbsp; La Pampa &nbsp;/&nbsp; Argentina
          </p>
          <ul
            aria-label="Qué hacemos"
            className="order-1 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-line pt-5 md:order-2 md:flex md:flex-wrap md:gap-x-8 md:gap-y-2 md:border-0 md:pt-0"
          >
            {disciplines.map((d, i) => (
              <li key={d}>
                <Link
                  href="/#servicios"
                  className={`type-eyebrow flex flex-col gap-1.5 transition-colors hover:text-night md:block ${i === 0 ? "text-night" : "text-muted"}`}
                >
                  <span aria-hidden="true" className="text-sky-strong md:hidden">
                    0{i + 1}
                  </span>
                  {d}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
