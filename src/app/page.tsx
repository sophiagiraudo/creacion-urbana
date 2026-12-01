import {
  Hero,
  About,
  Projects,
  BeforeAfterSection,
  Services,
  Differential,
  Investments,
  Contact,
  InstagramFeed,
} from "@/sections/home";

/**
 * Inicio. Los fondos se intercalan: hueso / night: Nosotros / proyectos (fondo que cambia con cada panel) / lámina / hueso / lámina / hueso / lámina / hueso.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <BeforeAfterSection />
      <Services />
      <Differential />
      <Investments />
      <Contact />
      <InstagramFeed />
    </>
  );
}
