import Link from "next/link";
import { contactChannels, nav, site } from "@/config/site";
import { LogoStacked } from "@/components/brand/Logo";
import { Year } from "@/components/ui/Year";
import { Marquee } from "@/components/motion/Marquee";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Arrow } from "@/components/icons/Arrow";

const marqueeItems = ["Gestión integral", "Diseño", "Acompañamiento", "Desarrollos propios", "Remodelaciones", "Inversiones"];

/**
 * Footer sobrio: marca, columnas de datos y la línea legal. Arriba, una banda sutil de texto en movimiento.
 * Móvil: todo centrado (logo, navegación en fila, contacto y ubicación). Desde tablet: logo + columnas.
 */
export function Footer() {
  const instagram = contactChannels.instagram;
  return (
    <footer className="on-dark bg-night-deep text-paper">
      <Marquee
        className="border-b border-paper/10 py-5 font-serif text-[1.375rem] font-light text-paper/45 md:text-[1.625rem]"
        items={[...marqueeItems, ...marqueeItems]}
      />
      {/* Móvil */}
      <div className="shell flex flex-col items-center pb-10 pt-14 text-center md:hidden">
        <Link href="/#inicio" className="text-paper" aria-label="Creación Urbana, volver al inicio">
          <LogoStacked />
        </Link>

        <nav aria-label="Pie de página" className="mt-12 w-full border-y border-paper/10 py-7">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="type-eyebrow text-paper transition-colors hover:text-sky">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col items-center gap-4 text-sm text-paper">
          {instagram.href ? (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-sky"
            >
              <InstagramIcon className="size-4" />
              {instagram.value}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          ) : null}
          <Link href="/#contacto" className="inline-flex items-center gap-2 transition-colors hover:text-sky">
            Escribinos <Arrow direction="up-right" className="text-[0.8125rem]" />
          </Link>
        </div>

        <p className="type-eyebrow mt-8 text-fog">
          {site.locality} &nbsp;·&nbsp; {site.region} &nbsp;·&nbsp; {site.country}
        </p>

        <p className="mt-10 text-xs text-fog">
          © <Year /> {site.name}. Todos los derechos reservados.
        </p>
      </div>

      {/* Tablet y escritorio */}
      <div className="shell hidden pb-10 pt-20 md:block">
        <div className="grid-12 gap-y-12">
          <Link
            href="/#inicio"
            className="col-span-4 inline-block self-start text-paper md:col-span-12 lg:col-span-4"
            aria-label="Creación Urbana, volver al inicio"
          >
            <LogoStacked />
          </Link>

          <div className="col-span-4 grid grid-cols-2 gap-x-6 gap-y-10 md:col-span-12 md:grid-cols-4 lg:col-span-8">
            <nav aria-label="Pie de página">
              <p className="type-eyebrow text-fog">Navegación</p>
              <ul className="mt-5 space-y-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="type-eyebrow text-paper transition-colors hover:text-sky">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="type-eyebrow text-fog">Ubicación</p>
              <p className="mt-5 text-sm leading-relaxed text-paper">
                {site.locality}, {site.region}
                <br />
                {site.country}
              </p>
            </div>

            {instagram.href ? (
              <div>
                <p className="type-eyebrow text-fog">Seguinos</p>
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-paper transition-colors hover:text-sky"
                >
                  <InstagramIcon className="size-4" />
                  {instagram.value}
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </div>
            ) : null}

            <div>
              <p className="type-eyebrow text-fog">Contacto</p>
              <Link href="/#contacto" className="mt-5 inline-flex items-center gap-2 text-sm text-paper transition-colors hover:text-sky">
                Escribinos <Arrow direction="up-right" className="text-[0.8125rem]" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center text-xs text-fog md:mt-20">
          <p>
            © <Year /> {site.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
