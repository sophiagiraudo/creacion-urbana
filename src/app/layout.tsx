import type { Metadata, Viewport } from "next";
import { Manrope, Montserrat, Newsreader } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/config/site";
import { ogImage, showPendingRenders } from "@/lib/media";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SiteLoader } from "@/components/layout/SiteLoader";

// Títulos: serif editorial moderna (referencia Aureli).
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

// Nombre de la marca: la tipografía del logo, en peso liviano para acompañar las líneas del isotipo.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat-brand",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

// La imagen OG es un render pendiente: se excluye en producción hasta su aprobación.
const ogImages = showPendingRenders
  ? [{ url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: ogImage.alt }]
  : [];

export const metadata: Metadata = {
  // Sin dominio definitivo: solo se define si existe NEXT_PUBLIC_SITE_URL.
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: ogImages,
  },
  twitter: {
    card: ogImages.length > 0 ? "summary_large_image" : "summary",
    title: site.title,
    description: site.description,
    images: ogImages.map((i) => i.url),
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

/** Layout común a todas las páginas del sitio: loader, header, contenido y footer. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${newsreader.variable} ${manrope.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body>
        <SiteLoader />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-3 focus:text-sm"
        >
          Saltar al contenido
        </a>
        <Providers>
          <Header />
          <main id="contenido" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
