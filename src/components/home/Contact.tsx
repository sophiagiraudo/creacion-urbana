import { contactChannels } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "./ContactForm";
import { Accent } from "@/components/ui/WipeWord";
import { PlanSketch } from "@/components/ui/PlanSketch";

export function Contact() {
  const channels = Object.values(contactChannels).filter((c) => c.verified && c.href && c.value);

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="relative overflow-hidden bg-lamina">
      <PlanSketch className="pointer-events-none absolute bottom-8 left-[max(1.5rem,calc(50vw-42rem))] hidden w-[15rem] text-night/30 lg:block" />
      <div className="shell grid-12 relative py-24 md:py-28 lg:py-32">
        <div className="col-span-4 md:col-span-12 lg:col-span-5">
          <SectionLabel>Contacto</SectionLabel>
          <h2 id="contacto-titulo" className="type-headline mt-8 text-night">
            Hablemos de tu <Accent>próximo proyecto.</Accent>
          </h2>
          <p className="type-body-lg mt-8 max-w-[24rem] text-body">
            Una propiedad para transformar, una idea o una oportunidad: contanos.
          </p>

          {channels.length > 0 ? (
            <ul className="mt-10 space-y-3">
              {channels.map((c) => (
                <li key={c.label} className="flex gap-4 text-sm">
                  <span className="w-24 text-muted">{c.label}</span>
                  <a
                    href={c.href ?? undefined}
                    className="text-night underline underline-offset-4"
                    {...(c.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="col-span-4 mt-16 md:col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
