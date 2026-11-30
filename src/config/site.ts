/**
 * Configuración institucional reemplazable.
 * Todo canal con `verified: false` o valor `null` NO se publica.
 * No completar con datos supuestos: solo con información confirmada por Creación Urbana.
 */

export interface NavItem {
  label: string;
  /**
   * Hoy apunta a secciones del inicio ("/#seccion"), así funciona desde cualquier página.
   * Cuando existan las páginas internas, cambiar por su ruta (p. ej. "/proyectos").
   */
  href: string;
}

export interface ContactChannel {
  label: string;
  /** Texto visible (p. ej. número o casilla). null = sin dato confirmado. */
  value: string | null;
  /** URL de destino (wa.me, mailto:, perfil). null = sin dato confirmado. */
  href: string | null;
  verified: boolean;
}

export const site = {
  name: "Creación Urbana",
  tagline: "Construcción & Remodelación",
  title: "Creación Urbana | Desarrollos inmobiliarios",
  description:
    "Creación Urbana es una desarrolladora inmobiliaria de Santa Rosa, La Pampa. Imaginamos, transformamos y desarrollamos propiedades para nuevas formas de habitar.",
  locality: "Santa Rosa",
  region: "La Pampa",
  country: "Argentina",
  /** Sin dominio definitivo: se toma de NEXT_PUBLIC_SITE_URL cuando exista. */
  url: process.env.NEXT_PUBLIC_SITE_URL || null,
} as const;

export const nav: NavItem[] = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Inversiones", href: "/#inversiones" },
  { label: "Contacto", href: "/#contacto" },
];

export const contactChannels: {
  whatsapp: ContactChannel;
  email: ContactChannel;
  instagram: ContactChannel;
} = {
  // WhatsApp y correo confirmados por la clienta (30/11/2026).
  whatsapp: {
    label: "WhatsApp",
    value: "+54 9 2954 23-8045",
    href: "https://wa.me/5492954238045",
    verified: true,
  },
  email: {
    label: "Correo",
    value: "creacionurbana4@gmail.com",
    href: "mailto:creacionurbana4@gmail.com",
    verified: true,
  },
  instagram: {
    label: "Instagram",
    value: "@creacionurbanasr",
    // Perfil confirmado por la clienta (28/11/2026).
    href: "https://www.instagram.com/creacionurbanasr/",
    verified: true,
  },
};

/** El formulario no tiene backend. Cambiar a true solo al conectar un servicio real. */
export const contactFormEnabled = false;

export const isDev = process.env.NODE_ENV !== "production";
