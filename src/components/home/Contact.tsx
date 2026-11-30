import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "./ContactForm";
import { Accent } from "@/components/ui/WipeWord";
import { PlanSketch } from "@/components/ui/PlanSketch";
import { contactChannels } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

const channelIcons = {
  whatsapp: <WhatsAppIcon className="size-4" />,
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" className="size-4">
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  ),
  instagram: <InstagramIcon className="size-4" />,
} as const;

export function Contact() {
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

          {/* Canales directos (solo los confirmados) */}
          <ul aria-label="Canales de contacto" className="mt-10 max-w-[24rem] border-t border-night/15">
            {(Object.keys(channelIcons) as (keyof typeof channelIcons)[]).map((key) => {
              const c = contactChannels[key];
              if (!c.verified || !c.href || !c.value) return null;
              const external = !c.href.startsWith("mailto:");
              return (
                <li key={key} className="border-b border-night/15">
                  <a
                    href={c.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 py-4 text-night transition-colors hover:text-sky-strong"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-night/20">
                      {channelIcons[key]}
                    </span>
                    <span className="flex flex-col">
                      <span className="type-eyebrow text-muted">{c.label}</span>
                      <span className="mt-1 text-[0.9375rem]">{c.value}</span>
                    </span>
                    {external ? <span className="sr-only"> (se abre en una pestaña nueva)</span> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="col-span-4 mt-16 md:col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
