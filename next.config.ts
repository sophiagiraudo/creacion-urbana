import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true (lo define el workflow de .github/workflows/pages.yml):
 * exporta el sitio como archivos estáticos en /out, bajo el subpath del repositorio
 * (https://<usuario>.github.io/creacion-urbana/). En desarrollo no cambia nada.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/creacion-urbana" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        // GitHub Pages no tiene servidor de imágenes: el loader solo antepone el basePath.
        images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
      }
    : {
        images: { formats: ["image/avif", "image/webp"] },
      }),
};

export default nextConfig;
