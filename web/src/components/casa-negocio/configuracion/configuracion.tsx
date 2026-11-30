import { cnConfigRecipes as r } from "@/design-system/recipes/casa-negocio-configuracion";
import type { CodigoAviso } from "@/features/casa-negocio/types";
import type { VistaConfiguracion } from "@/server/casa-negocio/vista-configuracion";

import { GRUPO_DE_MODULO, type ModuloCN } from "../header/tabs";

import { Avisos } from "./avisos";
import { Cuentas } from "./cuentas";
import { Gastos } from "./gastos";
import { Inicio } from "./inicio";
import { Permisos } from "./permisos";

/**
 * Alert rules each module configures (spec §5). Counting, arqueo and «sin
 * saldo» are about accounts, which both modules have, so they appear in both:
 * it is one switch, saved once.
 */
const AVISOS_DE: Record<ModuloCN, readonly CodigoAviso[]> = {
  negocio: [
    "RETIRO_SUPERA_GANANCIA",
    "CREDITO_SIN_PAGOS",
    "CUENTA_SIN_CONTAR",
    "ARQUEO_NO_CUADRA",
    "MOVIMIENTO_DEJA_SIN_SALDO",
  ],
  casa: [
    "FIJO_VENCIDO_SIN_PAGAR",
    "SOBRE_CERCA_DEL_TOPE",
    "SOBRES_CIERRE_NEGATIVO",
    "GASTO_ANUAL_PROXIMO",
    "CIERRE_SOBRANTE_SIN_AHORRO",
    "CUENTA_SIN_CONTAR",
    "ARQUEO_NO_CUADRA",
    "MOVIMIENTO_DEJA_SIN_SALDO",
  ],
};

/**
 * The sections of `Configuracion.dc.html` that belong to one module:
 * Negocio sets its accounts, its alerts and who can do what (the
 * capabilities cover both modules); Casa sets its accounts with the savings
 * goal, the fixed and variable expenses with the monthly goal, and its alerts.
 */
export function Configuracion({
  vista,
  modulo,
}: {
  vista: VistaConfiguracion;
  modulo: ModuloCN;
}) {
  const { puedeConfigurar } = vista;
  return (
    <>
      <Inicio inicio={vista.inicio} puedeConfigurar={puedeConfigurar} />
      <Cuentas
        cuentas={vista.cuentas}
        configuracion={vista.configuracion}
        puedeConfigurar={puedeConfigurar}
        hoy={vista.hoy}
        grupo={GRUPO_DE_MODULO[modulo]}
      />
      {modulo === "casa" ? (
        <Gastos
          gastos={vista.gastos}
          configuracion={vista.configuracion}
          puedeConfigurar={puedeConfigurar}
        />
      ) : null}
      <Avisos
        avisos={vista.avisos}
        puedeConfigurar={puedeConfigurar}
        codigos={AVISOS_DE[modulo]}
      />
      {modulo === "negocio" ? (
        <Permisos personas={vista.personas} puedeConfigurar={puedeConfigurar} />
      ) : null}
    </>
  );
}

/** Placeholder with the sections' footprint while the server reads. */
export function ConfiguracionCargando() {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando la configuración"
      className="contents"
    >
      <div className={r.section}>
        <div className={`${r.skeleton} ${r.skeletonTitle}`} />
        <div className={r.accounts}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`${r.skeleton} ${r.skeletonCard}`} />
          ))}
        </div>
      </div>
      <div className={r.section}>
        <div className={`${r.skeleton} ${r.skeletonTitle}`} />
        <div className={r.columns}>
          <div className={`${r.skeleton} ${r.skeletonColumn}`} />
          <div className={`${r.skeleton} ${r.skeletonColumn}`} />
        </div>
      </div>
      <div className={r.section}>
        <div className={`${r.skeleton} ${r.skeletonTitle}`} />
        <div className={`${r.skeleton} ${r.skeletonList}`} />
      </div>
    </div>
  );
}

export function ConfiguracionAviso({
  children,
}: {
  children: React.ReactNode;
}) {
  return <p className={r.notice}>{children}</p>;
}
