import { ISO } from "./logo-paths";
import { LOGO_FULL, LOGO_ISO, LOGO_TAG, LOGO_WORD } from "./logo-official";

interface IsoProps {
  className?: string;
  /** Escala del grosor de línea (útil a tamaños muy chicos). */
  weight?: number;
  /** Agrega pathLength=1 para animar el trazado (loader). */
  animated?: boolean;
  title?: string;
}

/** Isotipo en trazos (geometría reconstruida sobre el original): nítido a cualquier tamaño y animable. */
export function Iso({ className = "", weight = 1, animated = false, title }: IsoProps) {
  const delays = [0, 180, 420, 520];
  return (
    <svg
      viewBox={`0 0 ${ISO.width} ${ISO.height}`}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g fill="none" stroke="currentColor" strokeLinejoin="miter" strokeMiterlimit={10}>
        {ISO.strokes.map((s, i) => (
          <path
            key={i}
            d={s.d}
            strokeWidth={s.width * weight}
            {...(animated
              ? { pathLength: 1, style: { "--d": `${delays[i] ?? 0}ms` } as React.CSSProperties }
              : {})}
          />
        ))}
      </g>
      <g className={animated ? "site-loader__fill" : undefined}>
        {ISO.fills.map((f, i) => (
          <path key={i} d={f.d} fill="currentColor" />
        ))}
      </g>
    </svg>
  );
}

type Part = { d: string; width: number; height: number };

function LogoPart({ part, className = "" }: { part: Part; className?: string }) {
  return (
    <svg viewBox={`0 0 ${part.width} ${part.height}`} className={className} aria-hidden="true">
      <path d={part.d} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/** Isotipo del logo oficial (relleno). Hereda el color con `currentColor`. */
export function LogoIso({ className = "" }: { className?: string }) {
  return <LogoPart part={LOGO_ISO} className={className} />;
}

/** Nombre "CREACIÓN URBANA" del logo oficial. */
export function Wordmark({ className = "" }: { className?: string }) {
  return <LogoPart part={LOGO_WORD} className={className} />;
}

/** Bajada "CONSTRUCCIÓN & REMODELACIÓN" del logo oficial. */
export function Tagline({ className = "" }: { className?: string }) {
  return <LogoPart part={LOGO_TAG} className={className} />;
}

/**
 * Versión horizontal (header/footer): isotipo en trazos + nombre compuesto en Montserrat liviana.
 * El grosor de las letras acompaña al de las líneas del isotipo (el SVG oficial tiene letras
 * gruesas y rasterizadas que a este tamaño pesan más que el dibujo).
 */
export function LogoHorizontal({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <Iso className="h-10 w-auto" weight={1.05} />
      <span aria-hidden="true" className="flex flex-col gap-[0.4rem] whitespace-nowrap font-brand uppercase leading-none">
        <span className="text-[0.75rem] font-medium tracking-[0.26em]">Creación Urbana</span>
        <span className="hidden text-[0.5rem] font-normal tracking-[0.34em] opacity-70 sm:block">Construcción &amp; Remodelación</span>
      </span>
      <span className="sr-only">Creación Urbana — Construcción &amp; Remodelación</span>
    </span>
  );
}

/** Logo oficial completo (isotipo + nombre + bajada), tal cual el archivo de marca. */
export function LogoStacked({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block ${className}`}>
      <LogoPart part={LOGO_FULL} className="h-auto w-full" />
      <span className="sr-only">Creación Urbana — Construcción &amp; Remodelación</span>
    </span>
  );
}

