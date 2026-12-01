import Link from "next/link";
import { Arrow as ArrowIcon } from "@/components/icons/Arrow";

type Arrow = "right" | "up-right";
type Tone = "light" | "dark";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  /** "right" → (→) para avanzar; "up-right" → (↗) para acciones o enlaces externos. */
  arrow?: Arrow;
  external?: boolean;
  tone?: Tone;
  className?: string;
  onClick?: () => void;
}

/**
 * Estilo único de botón del sitio (todos los CTA lo usan): texto en mayúsculas, subrayado y flecha.
 * Al hover el subrayado se retira hacia la derecha y vuelve, y la flecha avanza.
 */
function classes(tone: Tone, className: string) {
  const color = tone === "dark" ? "text-paper" : "text-night";
  return `group/link type-eyebrow relative inline-flex w-fit items-center gap-3 pb-2 ${color} ${className}`;
}

function Inner({ children, arrow }: { children: React.ReactNode; arrow: Arrow }) {
  return (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`inline-flex text-[0.9375rem] leading-none transition-transform duration-500 ease-[var(--ease-editorial)] ${
          arrow === "right"
            ? "group-hover/link:translate-x-1"
            : "group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        }`}
      >
        <ArrowIcon direction={arrow} />
      </span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
        <span className="absolute inset-0 origin-right bg-current opacity-50 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover/link:scale-x-0" />
        <span className="absolute inset-0 origin-left scale-x-0 bg-current transition-transform delay-200 duration-500 ease-[var(--ease-editorial)] group-hover/link:scale-x-100" />
      </span>
    </>
  );
}

export function ArrowLink({
  href,
  children,
  arrow = "right",
  external = false,
  tone = "light",
  className = "",
  onClick,
}: ArrowLinkProps) {
  const Tag = external ? "a" : Link;
  return (
    <Tag
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={classes(tone, className)}
    >
      <Inner arrow={arrow}>{children}</Inner>
      {external ? <span className="sr-only"> (se abre en una pestaña nueva)</span> : null}
    </Tag>
  );
}

/** Mismo estilo que ArrowLink, para <button> (p. ej. enviar formulario). */
export function ArrowButton({
  children,
  arrow = "right",
  tone = "light",
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  arrow?: Arrow;
  tone?: Tone;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button type={type} className={`${classes(tone, className)} cursor-pointer`}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  );
}
