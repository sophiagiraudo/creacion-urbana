import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { AboutIso } from "./AboutIso";
import { ProcessStages } from "./ProcessStages";
import { Accent } from "@/components/ui/WipeWord";

/** Nosotros: la única sección oscura, con el isotipo en líneas finas que se arma con el scroll y el proceso que se arma al bajar. */
export function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="on-dark relative overflow-hidden bg-night text-paper">
      <AboutIso className="absolute -right-[38%] top-[4%] aspect-[1516/1164] w-[40rem] text-paper/[0.16] md:-right-[34%] md:w-[60rem] lg:-right-[30%] lg:top-[-4%] lg:w-[72rem]" />

      <div className="shell relative py-24 md:py-36">
        <div className="grid-12 items-end gap-y-10">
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

        <div className="mt-16 md:mt-24">
          <ProcessStages />
        </div>
      </div>
    </section>
  );
}
