import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { AboutIso } from "./AboutIso";
import { ProcessStages } from "./ProcessStages";
import { Accent } from "@/components/motion/WipeWord";

/** Nosotros: la única sección oscura, el proceso que se arma al bajar y el isotipo que se arma de fondo al costado. */
export function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="on-dark relative overflow-hidden bg-night text-paper">
      {/* Isotipo de fondo al costado derecho: apoyado abajo y cortado a la mitad por el borde de la pantalla,
          así sus líneas quedan al costado y no se cruzan con el contenido. */}
      <AboutIso className="absolute bottom-0 right-[-30rem] hidden aspect-[1516/1164] w-[40rem] text-paper/[0.09] lg:block 2xl:right-[-24rem] 2xl:w-[44rem]" />
      <div className="shell relative py-24 md:py-36">
        <div className="relative">
          <div className="grid-12 relative items-end gap-y-10">
            <div className="col-span-4 md:col-span-8">
              <SectionLabel tone="dark">Nosotros</SectionLabel>
              <Reveal>
                <h2 id="nosotros-titulo" className="type-headline mt-8 text-paper">
                  Transformamos espacios.
                  <br />
                  <Accent className="text-sky" wrap>Creamos nuevas formas de habitar.</Accent>
                </h2>
              </Reveal>
            </div>
            <Reveal className="col-span-4 md:col-span-4" delay={0.08}>
              <p className="max-w-[24rem] text-[0.9375rem] leading-relaxed text-paper/75">
                En Creación Urbana identificamos el potencial de cada propiedad y lo convertimos en espacios que
                combinan diseño, funcionalidad y valor. Acompañamos cada etapa, desde la idea hasta la entrega.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative mt-16 md:mt-24">
          <ProcessStages />
        </div>

      </div>
    </section>
  );
}
