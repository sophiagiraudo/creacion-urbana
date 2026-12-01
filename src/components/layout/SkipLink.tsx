/** Enlace "Saltar al contenido": oculto hasta que recibe foco con teclado. */
export function SkipLink({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-3 focus:text-sm"
    >
      Saltar al contenido
    </a>
  );
}
