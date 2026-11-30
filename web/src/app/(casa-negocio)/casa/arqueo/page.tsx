import type { Metadata } from "next";

import { ArqueoView } from "@/components/casa-negocio/arqueo/arqueo-view";
import { ModulePage } from "@/components/casa-negocio/module-page";
import { cargarVistaMes, encabezadoModulo, type PaginaModuloProps } from "@/server/casa-negocio/pagina";
import { construirVistaArqueo } from "@/server/casa-negocio/vista-arqueo";

import { guardarArqueoAction } from "../../_acciones/arqueo";

export const metadata: Metadata = { title: "Arqueo · Casa" };

/**
 * Arqueo of Casa: only this module's accounts. The month in `?mes=` only
 * drives the header: an arqueo always counts what is in each account now.
 */
export default async function ArqueoCasaPage({ searchParams }: PaginaModuloProps) {
  const vista = await cargarVistaMes(searchParams);
  const arqueo = construirVistaArqueo(vista.datos, "CASA");
  return (
    <ModulePage header={encabezadoModulo(vista, "casa/arqueo")}>
      <ArqueoView vista={arqueo} guardar={arqueo.puedeContar ? guardarArqueoAction : undefined} />
    </ModulePage>
  );
}
