import { NOMBRES_MES } from "@/features/casa-negocio/domain/dates";
import { pesos } from "@/features/casa-negocio/domain/texto";

/**
 * Money in full Colombian pesos, everywhere in the module: «$ 1.787.000»,
 * «−$ 1.499.000» (a true minus sign) and the cents when there are any
 * («$ 1.735.912,50»). No «1,6 M» abbreviations (father's request, 2-dic-2026).
 */
export function formatMoney(amount: number): string {
  return pesos(amount);
}

/** «1 de diciembre de 2026» from `YYYY-MM-DD`. */
export function fechaLarga(dia: string): string {
  const [y, m, d] = dia.split("-").map(Number);
  return `${d} de ${NOMBRES_MES[m - 1]} de ${y}`;
}
