import type { Metadata } from "next";

import { ModulePage } from "@/components/casa-negocio/module-page";
import { Resumen } from "@/components/casa-negocio/resumen/resumen";
import { cargarVistaMes, encabezadoModulo, type PaginaModuloProps } from "@/server/casa-negocio/pagina";
import { obtenerVistaResumen } from "@/server/casa-negocio/vista-resumen";

export const metadata: Metadata = { title: "Resumen · Negocio" };
export const dynamic = "force-dynamic";

/**
 * Resumen tab with live data (`server/casa-negocio/vista-resumen.ts`): it
 * demands `casa_negocio.ver` and reads every loan of the business
 * (`alcance.ts`). The tab looks at the last months up to today, so it does not
 * depend on the header's month.
 */
export default async function ResumenPage({ searchParams }: PaginaModuloProps) {
  const [vista, mes] = await Promise.all([obtenerVistaResumen(12), cargarVistaMes(searchParams)]);

  return (
    <ModulePage header={encabezadoModulo(mes, "negocio/resumen")}>
      <Resumen vista={vista} />
    </ModulePage>
  );
}
