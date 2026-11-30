import { ModulePage } from "@/components/casa-negocio/module-page";
import { ModuleState } from "@/components/casa-negocio/states/module-state";
import { Tablero } from "@/components/casa-negocio/tablero/tablero";
import type { ModuloCN } from "@/components/casa-negocio/header/tabs";
import {
  cargarVistaMes,
  encabezadoModulo,
  type PaginaModuloProps,
} from "@/server/casa-negocio/pagina";
import { construirTablero } from "@/server/casa-negocio/vista-tablero";

const QUE_CREAR: Record<ModuloCN, string> = {
  negocio: "Crea las cuentas del negocio con su saldo inicial para empezar.",
  casa: "Crea las cuentas de la casa con su saldo inicial para empezar.",
};

/**
 * The Tablero of one module (server component): the active month
 * (`?mes=AAAA-MM`) read from the database, run through the engine and the
 * alert evaluator with the saved configuration, filtered to the module
 * (`construirTablero`). Without the module's accounts there is nothing to
 * show yet, so it points to its Configuración; a month before the start
 * shows only where it starts.
 */
export async function TableroModulo({
  searchParams,
  modulo,
}: PaginaModuloProps & { modulo: ModuloCN }) {
  const vista = await cargarVistaMes(searchParams);
  const header = encabezadoModulo(vista, modulo);
  const tablero = construirTablero(vista.datos, vista.evaluado, modulo);

  if (tablero.estado === "sin-cuentas") {
    return (
      <ModulePage header={header}>
        <ModuleState
          title="Todavía no hay cuentas"
          text={
            tablero.puedeConfigurar
              ? QUE_CREAR[modulo]
              : "Quien configura el módulo debe crear las cuentas para empezar."
          }
          action={
            tablero.puedeConfigurar
              ? { label: "Ir a Configuración", href: tablero.hrefConfiguracion }
              : undefined
          }
        />
      </ModulePage>
    );
  }

  if (tablero.estado === "antes-del-inicio") {
    return (
      <ModulePage header={header}>
        <ModuleState title={tablero.titulo} action={tablero.accion} />
      </ModulePage>
    );
  }

  return (
    <ModulePage header={header}>
      <Tablero data={tablero.data} readOnly={header.readOnly} />
    </ModulePage>
  );
}
