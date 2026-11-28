import { contactChannels } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "./ContactForm";
import { Accent } from "@/components/ui/WipeWord";
import { PlanSketch } from "@/components/ui/PlanSketch";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Contact() {
  const channels = Object.values(contactChannels).filter((c) => c.verified && c.href && c.value);

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="relative overflow-hidden bg-lamina">
      <PlanSketch className="pointer-events-none absolute bottom-2 -left-20 hidden w-[28rem] text-night/35 lg:block" />
      <div className="shell grid-12 relative py-24 md:py-28 lg:pb-60 lg:pt-32">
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
                  <span className="flex w-28 items-center gap-2 text-muted">
                    {c.label === "Instagram" ? <InstagramIcon className="size-4" /> : null}
                    {c.label}
                  </span>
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
