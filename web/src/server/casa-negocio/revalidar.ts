/**
 * Cache invalidation after any write of Casa y Negocio.
 *
 * The family's money lives in two modules (`/negocio` and `/casa`) that read
 * the same month: a «retiro a la casa» written in Negocio is the house's
 * income, an arqueo or a configuration change moves both Tableros. So every
 * write invalidates both module layouts (and every tab below them), never
 * just the page it came from.
 */
import { revalidatePath } from "next/cache";

export const RUTAS_MODULOS = ["/negocio", "/casa"] as const;

export function revalidarCasaNegocio(): void {
  for (const ruta of RUTAS_MODULOS) revalidatePath(ruta, "layout");
}
