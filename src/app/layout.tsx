import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "@/styles/globals.css";
import { fontVariables } from "@/styles/fonts";
import { site } from "@/config/site";
import { ogImage } from "@/data/media";
import { showPendingRenders } from "@/config/env";
import { Providers } from "@/components/providers/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { SkipLink } from "@/components/layout/SkipLink";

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
    <html lang="es-AR" className={fontVariables} suppressHydrationWarning>
      <body>
        <SiteLoader />
        <SkipLink targetId="contenido" />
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
