import { Iso } from "@/components/brand/Logo";

/**
 * Intro de marca en cada carga: las líneas del isotipo se dibujan una por una,
 * aparece el nombre y la página se abre.
 * - CSS puro: no depende de JS y siempre termina (≈2.8s), aunque el JS falle.
 * - Caja de tamaño fijo con posiciones absolutas: nada de lo que se anima (nombre, tipografía que
 *   termina de cargar) puede mover el isotipo ni medio píxel.
 * - Se omite con prefers-reduced-motion.
 */
export function SiteLoader() {
  return (
    <div className="site-loader" aria-hidden="true">
      <div className="site-loader__box relative h-[180px] w-[280px]">
        <Iso className="site-loader__iso absolute left-[65px] top-0 h-[116px] w-[150px] text-night" weight={0.9} animated />
        <span className="site-loader__name absolute inset-x-0 top-[148px] h-5 whitespace-nowrap text-center font-brand text-[0.8125rem] font-normal uppercase leading-5 tracking-[0.28em] text-night">
          Creación Urbana
        </span>
      </div>
    </div>
  );
}
