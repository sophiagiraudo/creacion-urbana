/**
 * Banda de texto que se desplaza en loop (CSS puro). Se duplica el contenido para que el loop no tenga cortes.
 * Decorativa: aria-hidden. Con reduced motion queda quieta.
 */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (
    <span className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16">
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-10 md:gap-16">
          <span className={i % 2 ? "italic" : ""}>{t}</span>
          <span className="text-[0.35em] text-sky">◆</span>
        </span>
      ))}
    </span>
  );
  return (
    <div aria-hidden="true" className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
