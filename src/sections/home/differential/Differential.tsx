import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { Accent } from "@/components/motion/WipeWord";
import { LoadingLine } from "@/components/motion/LoadingLine";

const pillars = [
  {
    title: "Gestión integral",
    text: "Coordinamos cada etapa del proyecto para que no tengas que ocuparte de cada frente por separado.",
  },
  {
    title: "Diseño",
    text: "Pensamos los espacios con criterio funcional y estético, cuidando la luz, la circulación y los materiales.",
  },
  {
    title: "Acompañamiento",
    text: "Estamos presentes desde la primera conversación, con información clara en cada decisión.",
  },
];

/**
 * Diferencial (lámina beige): "estrenar" se descubre al entrar en pantalla y las líneas de cada
 * pilar se cargan una después de la otra.
 */
export function Differential() {
  return (
    <section id="diferencial" aria-labelledby="diferencial-titulo" className="relative overflow-hidden bg-lamina">
      <div className="shell grid-12 relative py-24 md:py-32">
        <div className="col-span-4 md:col-span-12">
          <SectionLabel>Diferencial</SectionLabel>
        </div>
        <div className="col-span-4 mt-10 md:col-span-12 md:mt-12 lg:col-span-7">
          <Reveal>
            <h2 id="diferencial-titulo" className="type-display text-night">
              La tranquilidad de{" "}
              <Accent>estrenar</Accent>{" "}
              sin construir.
            </h2>
          </Reveal>
        </div>
        <div className="col-span-4 mt-10 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end">
          <Reveal delay={0.1}>
            <p className="text-[0.9375rem] leading-relaxed text-body">
              Nos ocupamos del proceso completo: la búsqueda de la oportunidad, el diseño, la coordinación de la
              obra y el seguimiento de cada detalle. Vos te enfocás en lo que importa: imaginar cómo vas a
              habitar tu nuevo espacio.
            </p>
          </Reveal>
        </div>
        <ol className="col-span-4 mt-16 grid gap-10 md:col-span-12 md:mt-24 md:grid-cols-3 md:gap-6">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={0.3 + 0.35 * i}>
              <LoadingLine delay={0.3 + 0.35 * i} />
              <div className="flex items-baseline justify-between pt-6">
                <h3 className="font-serif text-[1.75rem] font-light leading-tight text-night">{p.title}</h3>
                <p className="type-eyebrow text-sky-deep">0{i + 1}</p>
              </div>
              <p className="mt-3 max-w-[22rem] text-[0.9375rem] leading-relaxed text-body">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
