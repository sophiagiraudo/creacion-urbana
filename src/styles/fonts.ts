import { Manrope, Montserrat, Newsreader } from "next/font/google";

// Títulos: serif editorial moderna (referencia Aureli).
export const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

// Nombre de la marca: la tipografía del logo, en peso liviano para acompañar las líneas del isotipo.
export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat-brand",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

/** Variables CSS de las tres familias, para aplicar en <html>. */
export const fontVariables = `${newsreader.variable} ${manrope.variable} ${montserrat.variable}`;
