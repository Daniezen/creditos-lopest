import type { Metadata } from "next";

import { Configuracion, ConfiguracionAviso } from "@/components/casa-negocio/configuracion/configuracion";
import { ModulePage } from "@/components/casa-negocio/module-page";
import { CasaNegocioPermisoError } from "@/server/casa-negocio/errors";
import { cargarVistaMes, encabezadoModulo, type PaginaModuloProps } from "@/server/casa-negocio/pagina";
import { obtenerVistaConfiguracion } from "@/server/casa-negocio/vista-configuracion";

export const metadata: Metadata = { title: "Configuración · Negocio" };

/**
 * Configuración of Negocio: only this module's sections (see `Configuracion`).
 * Anyone with `casa_negocio.ver` sees it; only `casa_negocio.configurar`
 * gets the editing controls, and every action re-checks it on the server.
 */
export default async function ConfiguracionNegocioPage({ searchParams }: PaginaModuloProps) {
  // Both reads at once: the header's month and the settings are independent.
  const [mes, vista] = await Promise.all([
    cargarVistaMes(searchParams),
    obtenerVistaConfiguracion().catch((error: unknown) => {
      if (error instanceof CasaNegocioPermisoError) return error;
      throw error;
    }),
  ]);
  const header = encabezadoModulo(mes, "negocio/configuracion");
  if (vista instanceof CasaNegocioPermisoError) {
    return (
      <ModulePage header={{ ...header, readOnly: true }}>
        <ConfiguracionAviso>{vista.message}</ConfiguracionAviso>
      </ModulePage>
    );
  }
  return (
    <ModulePage header={header}>
      <Configuracion vista={vista} modulo="negocio" />
    </ModulePage>
  );
}
