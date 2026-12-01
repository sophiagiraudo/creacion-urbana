import { ArrowLink } from "@/components/ui/ArrowLink";
import { media } from "@/data/media";
import { RenderImage } from "@/components/media/RenderImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { ClipReveal, Parallax } from "@/components/motion/Parallax";
import { ImageCycle } from "@/components/media/ImageCycle";
import { Accent } from "@/components/motion/WipeWord";
import { PlanColumn } from "@/components/illustrations/PlanColumn";

/** Inversiones (fondo blanco). Al costado derecho, un plano vertical que se despliega al scrollear. */
export function Investments() {
  return (
    <section id="inversiones" aria-labelledby="inversiones-titulo" className="relative overflow-hidden bg-ivory">
      {/* Plano vertical a todo el alto, pegado al borde derecho y casi oculto. */}
      <PlanColumn className="absolute inset-y-0 right-0 hidden w-14 text-night/25 lg:block xl:w-36 2xl:w-44" />
      <div className="shell grid-12 relative items-center py-24 md:py-32">
        <div className="relative col-span-4 md:col-span-5 lg:col-span-5">
          <ClipReveal>
            <ImageCycle
              slides={[
                { asset: media.atardecerVertical, caption: "Edificio Avenida — Locales y oficinas" },
                { asset: media.atardecerFrente, caption: "Edificio Avenida — Frente" },
              ]}
              ratio={4 / 5}
              interval={4500}
              sizes="(min-width: 1024px) 36vw, (min-width: 768px) 40vw, 100vw"
            />
          </ClipReveal>
        </div>

        <div className="col-span-4 mt-14 md:col-span-6 md:col-start-7 md:mt-0">
          <SectionLabel>Inversiones</SectionLabel>
          <Reveal>
            <h2 id="inversiones-titulo" className="type-headline mt-8 text-night">
              Creemos en el valor de <Accent>transformar.</Accent>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-[28rem] text-[0.9375rem] leading-relaxed text-body">
              Desarrollamos oportunidades inmobiliarias a partir de una selección cuidadosa de propiedades y una
              gestión integral de cada proyecto.
            </p>
            <ArrowLink href="/#contacto" arrow="up-right" className="mt-10">
              Quiero conocer las oportunidades
            </ArrowLink>
          </Reveal>
          <Parallax amount={50} className="mt-20 hidden max-w-[16rem] md:block">
            <RenderImage asset={media.arcosAcceso} ratio={4 / 3} sizes="256px" />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
