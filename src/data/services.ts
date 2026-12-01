import type { Service } from "@/types";
import { media } from "./media";

export const services: Service[] = [
  {
    number: "01",
    title: "Desarrollos propios",
    description: "Identificamos oportunidades y desarrollamos propiedades con una visión integral.",
    image: media.viviendasA,
  },
  {
    number: "02",
    title: "Remodelaciones integrales",
    description: "Transformamos tu propiedad gestionando cada etapa del proceso.",
    // Imagen casi cuadrada: recorta bien en 4:3 (escritorio y desplegable móvil). La vertical anterior quedaba muy cortada.
    image: media.atardecerFrente,
  },
  {
    number: "03",
    title: "Asesoramiento inmobiliario y flipping",
    description: "Te acompañamos a identificar y transformar propiedades para habitar o revender.",
    image: media.arcosBalcon,
  },
];
