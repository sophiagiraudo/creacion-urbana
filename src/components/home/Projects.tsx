import { featuredProjects } from "@/data/projects";
import { RenderImage } from "@/components/ui/RenderImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectsSequence } from "./ProjectsSequence";
import { Accent } from "@/components/ui/WipeWord";

/**
 * Proyectos destacados (fondo animado con el scroll; la ubicación va como etiqueta translúcida sobre la imagen principal).
 * Base (móvil, tablet, reduced motion, sin JS): grilla editorial vertical.
 * Escritorio con movimiento: ProjectsSequence activa una secuencia horizontal vinculada al scroll.
 */
export function Projects() {
  const [first, second] = featuredProjects;

  return (
    <ProjectsSequence>
      <div className="projects-viewport">
        <div className="projects-track shell">
          {/* Intro */}
          <div className="project-panel project-panel--intro pb-14 pt-24 md:pt-32">
            <SectionLabel>Proyectos</SectionLabel>
            <h2 id="proyectos-titulo" className="type-headline mt-8 text-night">
              Ideas que <Accent>toman forma.</Accent>
            </h2>
            <p className="type-body-lg mt-7 max-w-[26rem] text-body">
              Una selección de los proyectos en los que estamos trabajando.
            </p>
          </div>

          {first ? (
            <article
              aria-labelledby={`p-${first.slug}`}
              className="project-panel project-panel--wide grid-12 items-center py-14 md:py-20"
            >
              <div className="col-span-4 md:col-span-7">
                {first.images[0] ? (
                  <RenderImage asset={first.images[0]} badge={first.disclaimer} native moving sizes="(min-width: 768px) 652px, 100vw" />
                ) : null}
              </div>
              <div className="col-span-4 mt-8 md:col-span-5 md:mt-0 md:pl-4">
                <ProjectMeta project={first} />
                {first.images[1] ? (
                  <RenderImage
                    asset={first.images[1]}
                    native
                    className="mt-10"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                ) : null}
              </div>
            </article>
          ) : null}

          {second ? (
            <article
              aria-labelledby={`p-${second.slug}`}
              className="project-panel project-panel--wide grid-12 items-center py-14 md:py-20"
            >
              <div className="col-span-4 md:col-span-4">
                <ProjectMeta project={second} />
                {second.images[1] ? (
                  <RenderImage
                    asset={second.images[1]}
                    native
                    className="mt-10 hidden md:block"
                    sizes="(min-width: 1024px) 22vw, 30vw"
                  />
                ) : null}
              </div>
              <div className="col-span-4 mt-8 md:col-span-8 md:mt-0">
                {second.images[0] ? (
                  <RenderImage
                    asset={second.images[0]}
                    badge={second.disclaimer}
                    moving
                    sizes="(min-width: 1024px) 46vw, (min-width: 768px) 64vw, 100vw"
                  />
                ) : null}
                <div className="mt-4 grid grid-cols-2 gap-4 md:mt-6 md:gap-6">
                  {second.images.slice(2, 4).map((img, i) => (
                    <RenderImage
                      key={`${second.slug}-${i}`}
                      asset={img}
                      ratio={16 / 10}
                      sizes="(min-width: 1024px) 22vw, (min-width: 768px) 31vw, 50vw"
                    />
                  ))}
                </div>
              </div>
            </article>
          ) : null}

          {/* Cierre */}
          <div className="project-panel project-panel--end flex flex-col items-start justify-center pb-24 pt-14 md:pb-32">
            <p className="font-serif text-3xl font-light leading-tight text-night md:text-[2.25rem]">
              Nuevos proyectos se sumarán a medida que se confirmen.
            </p>
            <ArrowLink href="/#proyectos" arrow="up-right" className="mt-10">
              Conocé nuestros proyectos
            </ArrowLink>
          </div>
        </div>
      </div>
    </ProjectsSequence>
  );
}

function ProjectMeta({
  project,
}: {
  project: { slug: string; title: string; summary: string };
}) {
  return (
    <div>
      <h3 id={`p-${project.slug}`} className="type-title text-night">
        {project.title}
      </h3>
      <p className="mt-4 max-w-[26rem] text-[0.9375rem] leading-relaxed text-body">{project.summary}</p>
    </div>
  );
}
