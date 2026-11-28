import Image from "next/image";
import { contactChannels } from "@/config/site";
import { publishedInstagramItems } from "@/data/instagram";
import { isPublishable } from "@/lib/media";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Accent } from "@/components/ui/WipeWord";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

/**
 * Galería de Instagram (fondo marfil), antes del footer.
 * Fase estática: hasta 6 imágenes; cada una enlaza a su publicación o, si no se conoce, al perfil.
 * Integración futura con la API oficial de Meta: ver src/data/instagram.ts.
 */
export function InstagramFeed() {
  const profile = contactChannels.instagram;
  const items = publishedInstagramItems.filter((i) => isPublishable(i.image));

  if (!profile.href && items.length === 0) return null;

  return (
    <section aria-labelledby="instagram-titulo" className="bg-ivory">
      <div className="shell py-24 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 text-muted">
              <InstagramIcon className="size-[1.125rem]" />
              <SectionLabel>Instagram {profile.value}</SectionLabel>
            </div>
            <h2 id="instagram-titulo" className="type-headline mt-6 max-w-[18ch] text-night">
              Una mirada a nuestro <Accent>día a día.</Accent>
            </h2>
          </div>
          {profile.href ? (
            <ArrowLink href={profile.href} arrow="up-right" external>
              <span className="inline-flex items-center gap-2.5">
                <InstagramIcon className="size-4" />
                Seguinos en Instagram
              </span>
            </ArrowLink>
          ) : null}
        </div>

        {items.length > 0 ? (
          <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.permalink ?? profile.href ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block"
                >
                  <span className="img-zoom relative block aspect-square overflow-hidden bg-stone">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 768px) 32vw, 50vw"
                      className="object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-end justify-end bg-night/0 p-3 text-paper opacity-0 transition-all duration-500 group-hover:bg-night/35 group-hover:opacity-100"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="sr-only"> (abre Instagram en una pestaña nueva)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

      </div>
    </section>
  );
}
