import type { CnIdentity } from "../types";

/**
 * Casa y Negocio is two modules that read the same money: Negocio (`/negocio`)
 * and Casa (`/casa`). The father asked for them apart (30-nov-2026); they
 * stay connected because both read one month (`cargarVistaMes`) and a
 * «retiro a la casa» written in Negocio is the house's income.
 *
 * A tab id IS its path without the leading slash (`negocio/arqueo`), so the
 * module of a tab is its first segment and its href needs no lookup table.
 *
 * Each module keeps the canvas grouping (spec §4): to look │ to write down │
 * Configuración.
 */
export type ModuloCN = "negocio" | "casa";

export type CasaNegocioTab =
  | "negocio"
  | "negocio/resumen"
  | "negocio/movimientos"
  | "negocio/arqueo"
  | "negocio/configuracion"
  | "casa"
  | "casa/movimientos"
  | "casa/ahorro"
  | "casa/arqueo"
  | "casa/configuracion";

export interface TabDef {
  id: CasaNegocioTab;
  label: string;
  href: string;
  identity?: CnIdentity;
}

const tab = (
  id: CasaNegocioTab,
  label: string,
  identity?: CnIdentity,
): TabDef => ({ id, label, href: `/${id}`, identity });

export const MODULOS_CN: Record<
  ModuloCN,
  { nombre: string; href: string; grupos: readonly (readonly TabDef[])[] }
> = {
  negocio: {
    nombre: "Negocio",
    href: "/negocio",
    grupos: [
      [tab("negocio", "Tablero"), tab("negocio/resumen", "Resumen")],
      [
        tab("negocio/movimientos", "Movimientos", "negocio"),
        tab("negocio/arqueo", "Arqueo"),
      ],
      [tab("negocio/configuracion", "Configuración")],
    ],
  },
  casa: {
    nombre: "Casa",
    href: "/casa",
    grupos: [
      [tab("casa", "Tablero")],
      [
        tab("casa/movimientos", "Movimientos", "casa"),
        tab("casa/ahorro", "Ahorro", "ahorro"),
        tab("casa/arqueo", "Arqueo"),
      ],
      [tab("casa/configuracion", "Configuración")],
    ],
  },
};

/** Module a tab belongs to: the first segment of its id. */
export function moduloDe(tab: CasaNegocioTab): ModuloCN {
  return tab.split("/")[0] as ModuloCN;
}

/** Tab groups of the module a tab belongs to. */
export function gruposDe(tab: CasaNegocioTab): readonly (readonly TabDef[])[] {
  return MODULOS_CN[moduloDe(tab)].grupos;
}

/** Every tab of both modules. */
export const CASA_NEGOCIO_TABS: readonly TabDef[] = [
  ...MODULOS_CN.negocio.grupos.flat(),
  ...MODULOS_CN.casa.grupos.flat(),
];

/** The account group (`CnGrupo`) a module owns. */
export const GRUPO_DE_MODULO = {
  negocio: "NEGOCIO",
  casa: "CASA",
} as const satisfies Record<ModuloCN, "NEGOCIO" | "CASA">;
