import Link from "next/link";
import { Iso } from "@/components/brand/Logo";

/**
 * Sello circular: texto que gira lento alrededor del isotipo (CSS puro).
 * Con reduced motion queda quieto.
 */
export function RotatingBadge({
  text = "Creación Urbana · Santa Rosa · La Pampa · ",
  href = "/#proyectos",
  label = "Ver proyectos",
  className = "",
}: {
  text?: string;
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`group/badge relative flex size-28 items-center justify-center rounded-full bg-ivory text-night ${className}`}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true" className="badge-spin absolute inset-0 size-full">
        <defs>
          <path id="badge-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text fontSize="6.5" fill="currentColor" fontFamily="var(--font-manrope), sans-serif" fontWeight={500}>
          <textPath href="#badge-circle" textLength="236" lengthAdjust="spacing">{text.toUpperCase()}</textPath>
        </text>
      </svg>
      <Iso className="w-[34%] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover/badge:scale-110" weight={1.2} />
    </Link>
  );
}
