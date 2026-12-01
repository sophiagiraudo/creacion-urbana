// Genera los SVG de marca a partir del logo oficial (assets/marca/logo-creacion-urbana.png).
// - Isotipo: reconstrucción geométrica con trazos (medida sobre el PNG; coincide con el original)
//   para que sea nítido a cualquier tamaño y se pueda animar línea por línea.
// - Nombre y bajada: vectorizados con potrace (respetan las letras originales).
// Salidas:
//   public/brand/iso.svg · logo.svg (apilado) · logo-horizontal.svg
//   src/app/icon.svg (favicon)
//   src/components/brand/generated/logo-strokes.ts (datos para los componentes React)
// Uso: npm run logo
import sharp from "sharp";
import potrace from "potrace";
import { mkdir, writeFile } from "node:fs/promises";

const SRC = "assets/marca/logo-creacion-urbana.png";

// ---------- Isotipo geométrico (coordenadas del PNG 2400x1748, origen en 430,18) ----------
const OX = 430;
const OY = 18;
const ISO_W = 1516;
const ISO_H = 1164;
const poly = (pts, close = false) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${x - OX} ${y - OY}`).join(" ") + (close ? "Z" : "");

const ISO = {
  width: ISO_W,
  height: ISO_H,
  strokes: [
    // Alero izq. → techo → alero der. → marco → puerta → pared derecha (un solo trazo continuo)
    {
      d: poly([
        [673, 355], [457, 355], [457, 484], [1186, 50], [1919, 485], [1919, 355], [891, 355],
        [891, 1153], [1059, 1153], [1059, 812], [1312, 812], [1312, 1153], [1702, 1153], [1702, 499],
      ]),
      width: 33,
    },
    // Pared izquierda
    { d: poly([[674, 339], [674, 1171]]), width: 34 },
    // Casita interior: caja y poste
    { d: `M${1157.5 - OX} ${993 - OY}h65v33h-65Z`, width: 17 },
    { d: poly([[1190, 1034], [1190, 1152]]), width: 18 },
  ],
  fills: [
    // Techo de la casita interior
    { d: poly([[1190, 928], [1247, 985], [1133, 985]], true) },
  ],
};

// ---------- Letras (potrace) ----------
const regions = {
  wordmark: { left: 18, top: 1307, width: 2360, height: 230 },
  tagline: { left: 104, top: 1624, width: 2156, height: 104 },
};

function trace(buffer) {
  return new Promise((resolve, reject) => {
    potrace.trace(
      buffer,
      { threshold: 128, turdSize: 6, optTolerance: 0.3, alphaMax: 1, color: "#000", background: "transparent" },
      (err, svg) => (err ? reject(err) : resolve(svg)),
    );
  });
}

async function regionPath(r) {
  // Forma = canal alfa del PNG, invertido para que quede negra sobre blanco.
  const buf = await sharp(SRC).extract(r).extractChannel(3).negate().png().toBuffer();
  const svg = await trace(buf);
  const d = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]).join(" ");
  return { width: r.width, height: r.height, d };
}

const WORDMARK = await regionPath(regions.wordmark);
const TAGLINE = await regionPath(regions.tagline);

// ---------- SVG helpers ----------
const isoMarkup = (tx = 0, ty = 0, s = 1) =>
  `<g transform="translate(${tx} ${ty}) scale(${s})">` +
  `<g fill="none" stroke="currentColor" stroke-linejoin="miter" stroke-miterlimit="10">` +
  ISO.strokes.map((p) => `<path d="${p.d}" stroke-width="${p.width}"/>`).join("") +
  `</g>` +
  ISO.fills.map((p) => `<path d="${p.d}" fill="currentColor"/>`).join("") +
  `</g>`;

const svgDoc = (w, h, body, title, color = "currentColor") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="${color}" color="${color}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

await mkdir("public/brand", { recursive: true });
await mkdir("src/components/brand/generated", { recursive: true });

// Isotipo
await writeFile("public/brand/iso.svg", svgDoc(ISO_W, ISO_H, isoMarkup(), "Creación Urbana"));

// Logo apilado (posiciones originales)
await writeFile(
  "public/brand/logo.svg",
  svgDoc(
    2400,
    1748,
    isoMarkup(OX, OY) +
      `<path transform="translate(${regions.wordmark.left} ${regions.wordmark.top})" d="${WORDMARK.d}"/>` +
      `<path transform="translate(${regions.tagline.left} ${regions.tagline.top})" d="${TAGLINE.d}"/>`,
    "Creación Urbana — Construcción &amp; Remodelación",
  ),
);

// Logo horizontal (isotipo + nombre), para header
const hIsoH = 520;
const hScale = hIsoH / ISO_H;
const hIsoW = Math.round(ISO_W * hScale);
const gap = 120;
const hW = hIsoW + gap + WORDMARK.width;
await writeFile(
  "public/brand/logo-horizontal.svg",
  svgDoc(
    hW,
    hIsoH,
    isoMarkup(0, 0, hScale) +
      `<path transform="translate(${hIsoW + gap} ${(hIsoH - WORDMARK.height) / 2})" d="${WORDMARK.d}"/>`,
    "Creación Urbana",
  ),
);

// Favicon (isotipo en grafito azulado, con margen)
const pad = 160;
await writeFile(
  "src/app/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad - 120} ${ISO_W + pad * 2} ${ISO_W + pad * 2}" color="#1b2a33">${isoMarkup()}</svg>\n`,
);

await writeFile(
  "src/components/brand/generated/logo-strokes.ts",
  `// Generado por scripts/trace-logo.mjs. No editar a mano.\n` +
    `export const ISO = ${JSON.stringify(ISO)} as const;\n` +
    `export const WORDMARK = ${JSON.stringify(WORDMARK)} as const;\n` +
    `export const TAGLINE = ${JSON.stringify(TAGLINE)} as const;\n`,
);

console.log("ok · wordmark", WORDMARK.d.length, "· tagline", TAGLINE.d.length);
