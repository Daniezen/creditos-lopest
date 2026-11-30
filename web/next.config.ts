import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

import { securityHeaderRoutes } from "./src/server/security/security-headers";

const appRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",

  /** Do not advertise the framework (`x-powered-by: Next.js`). */
  poweredByHeader: false,

  /**
   * Security headers on every response — pages, API and static files. The
   * policy and its reasons live in one authority,
   * src/server/security/security-headers.ts; nothing else writes them.
   */
  async headers() {
    return securityHeaderRoutes();
  },

  /**
   * Casa y Negocio was one module at /casa-negocio until 30-nov-2026; it is
   * now two, /negocio and /casa. Old links and bookmarks land on the same
   * content in its new place (temporary redirects: the query, e.g. `?mes=`,
   * is kept by Next).
   */
  async redirects() {
    const temporal = (source: string, destination: string) => ({
      source,
      destination,
      permanent: false,
    });
    return [
      temporal("/casa-negocio", "/negocio"),
      temporal("/casa-negocio/negocio", "/negocio/movimientos"),
      temporal("/casa-negocio/resumen", "/negocio/resumen"),
      temporal("/casa-negocio/arqueo", "/negocio/arqueo"),
      temporal("/casa-negocio/configuracion", "/negocio/configuracion"),
      temporal("/casa-negocio/casa", "/casa/movimientos"),
      temporal("/casa-negocio/ahorro", "/casa/ahorro"),
      // Reportes was removed (30-nov-2026): Negocio → Resumen replaces it.
      temporal("/reportes", "/negocio/resumen"),
      temporal("/analytics", "/negocio/resumen"),
    ];
  },

  turbopack: {
    root: appRoot,
  },
};

export default nextConfig;
