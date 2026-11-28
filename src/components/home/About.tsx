import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { AboutIso } from "./AboutIso";
import { ProcessStages } from "./ProcessStages";
import { Accent } from "@/components/ui/WipeWord";

/** Nosotros: la única sección oscura, con el isotipo que se arma de fondo y el proceso que se arma al bajar. */
export function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="on-dark relative overflow-hidden bg-night text-paper">
      <div className="shell relative py-24 md:py-36">
        <div className="relative">
          {/* Isotipo: ocupa solo el bloque del título (no se cruza con las etapas) y se desvanece hacia abajo. */}
          <AboutIso className="absolute -right-[30%] -top-24 bottom-[-2rem] aspect-[1516/1164] text-paper/[0.11] [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)] md:-right-[18%] md:-top-36 lg:-right-[15%]" />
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

        <div className="mt-16 md:mt-24">
          <ProcessStages />
        </div>
      </div>
    </section>
  );
}
