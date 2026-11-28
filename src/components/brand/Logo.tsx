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
 * Versión horizontal (header): isotipo, nombre y bajada del logo oficial en vector
 * (Montserrat Bold, igual que la marca), en una línea. Hereda el color con `currentColor`.
 */
export function LogoHorizontal({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoIso className="h-11 w-auto" />
      <span aria-hidden="true" className="flex flex-col items-start gap-[0.4rem]">
        <Wordmark className="h-[0.8rem] w-auto" />
        <Tagline className="hidden h-[0.36rem] w-auto opacity-75 sm:block" />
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

