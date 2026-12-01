/**
 * Flecha en trazo fino (reemplaza los caracteres → y ↗, que dependen de la fuente y se ven desparejos).
 * Hereda el color con `currentColor`; el tamaño lo define quien la usa (por defecto 1em).
 */
export function Arrow({ direction = "right", className = "" }: { direction?: "right" | "up-right"; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="square"
      aria-hidden="true"
      className={`inline-block size-[1em] shrink-0 ${direction === "up-right" ? "-rotate-45" : ""} ${className}`}
    >
      <path d="M1.5 8h12.5M9.5 3.5 14 8l-4.5 4.5" />
    </svg>
  );
}
