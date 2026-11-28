// Genera recortes optimizados (WebP) a partir de los renders originales.
// Los originales en assets/ NO se modifican.
// Criterio de recorte: excluir carteles/logos inventados, direcciones, medidas y textos de lámina.
// Uso: npm run images
import sharp from "sharp";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";

const SRC = "assets/renders-por-validar";
const OUT = "public/renders-por-validar";

/** @type {{ out: string; src: string; crop: { left: number; top: number; width: number; height: number }; width?: number; quality?: number }[]} */
const jobs = [
  // ── Imágenes grandes: solo desde renders de alta resolución (1312px) ──
  // Hero: arcos derechos y escalera, sin el cartel superior.
  { out: "hero-fachada-arcos.webp", src: "Fachada urbana elegante al anochecer.png", crop: { left: 620, top: 195, width: 692, height: 1004 } },
  { out: "anochecer-izquierda.webp", src: "Fachada urbana elegante al anochecer.png", crop: { left: 0, top: 195, width: 640, height: 1004 } },
  { out: "atardecer-frente.webp", src: "Fachada moderna Creación Urbana al atardecer.png", crop: { left: 0, top: 180, width: 1050, height: 1019 } },
  { out: "atardecer-vertical.webp", src: "Fachada moderna Creación Urbana al atardecer.png", crop: { left: 100, top: 180, width: 760, height: 1019 } },
  { out: "arcos-balcon.webp", src: "Fachada Urbana con Arcos Iluminados.png", crop: { left: 0, top: 200, width: 560, height: 440 } },
  { out: "arcos-acceso.webp", src: "Fachada Urbana con Arcos Iluminados.png", crop: { left: 0, top: 400, width: 560, height: 799 } },
  { out: "comercial-planta-baja.webp", src: "Fachada moderna Creación Urbana al atardecer.png", crop: { left: 0, top: 560, width: 1312, height: 639 } },
  { out: "comercial-arcos.webp", src: "Fachada Urbana con Arcos Iluminados.png", crop: { left: 0, top: 640, width: 1312, height: 470 } },
  // ── Láminas (baja resolución): solo tamaños medianos o chicos ──
  { out: "viviendas-esquina-a.webp", src: "Dos casas en esquina_ diseño y armonía.png", crop: { left: 660, top: 150, width: 652, height: 400 } },
  { out: "viviendas-esquina-b.webp", src: "Dos casas modernas en esquina.png", crop: { left: 0, top: 120, width: 658, height: 285 } },
  { out: "comercial-patio-oficinas.webp", src: "Tablero Arquitectónico Creación Urbana.png", crop: { left: 804, top: 724, width: 470, height: 246 } },
  { out: "comercial-estacionamiento.webp", src: "Tablero Arquitectónico Creación Urbana.png", crop: { left: 1020, top: 420, width: 504, height: 254 } },
  { out: "detalle-escalera.webp", src: "Fachada Urbana con Arcos Iluminados.png", crop: { left: 1000, top: 640, width: 312, height: 440 } },
  // ── Cuadrados para la grilla de Instagram (se muestran a ≤ 220px) ──
  { out: "ig-escalera.webp", src: "Fachada Urbana con Arcos Iluminados.png", crop: { left: 1000, top: 700, width: 312, height: 312 } },
  { out: "ig-interior-oficina.webp", src: "Fachada moderna Creación Urbana y planos arquitectónicos.png", crop: { left: 930, top: 748, width: 212, height: 212 } },
  { out: "ig-acceso.webp", src: "Lámina arquitectónica de Creación Urbana.png", crop: { left: 624, top: 846, width: 288, height: 288 } },
  { out: "ig-patio.webp", src: "Tablero Arquitectónico Creación Urbana.png", crop: { left: 880, top: 724, width: 246, height: 246 } },
  { out: "ig-viviendas.webp", src: "Dos casas en esquina_ diseño y armonía.png", crop: { left: 760, top: 160, width: 380, height: 380 } },
  { out: "ig-vidriera.webp", src: "Fachada moderna Creación Urbana al atardecer.png", crop: { left: 380, top: 640, width: 520, height: 520 } },
  // Open Graph (1200x630), sin cartel.
  { out: "og-render.jpg", src: "Fachada urbana elegante al anochecer.png", crop: { left: 0, top: 560, width: 1312, height: 639 }, width: 1200 },
];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

for (const job of jobs) {
  let img = sharp(path.join(SRC, job.src)).extract(job.crop);
  if (job.out.endsWith(".jpg")) {
    img = img.resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82, mozjpeg: true });
  } else {
    if (job.width) img = img.resize({ width: job.width });
    img = img.webp({ quality: job.quality ?? 84 });
  }
  const info = await img.toFile(path.join(OUT, job.out));
  console.log(`${job.out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}
