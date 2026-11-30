import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Projects } from "@/components/home/Projects";
import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { Services } from "@/components/home/Services";
import { Differential } from "@/components/home/Differential";
import { Investments } from "@/components/home/Investments";
import { Contact } from "@/components/home/Contact";
import { InstagramFeed } from "@/components/home/InstagramFeed";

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
